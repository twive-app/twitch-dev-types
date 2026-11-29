// Finds the Twitch changelog entries that affect this package. No Claude, no dependencies – Node.js >= 22.
// Used by .github/workflows/twitch-changelog.yml:
//
//   check --since <date> --state <file> [--feed <file>] [--output <file>]
//         new relevant entries (on or after --since, not in the state file) → JSON file + GitHub outputs
//   entry --input <file> --date <date> --output <file>
//         one entry as Markdown for the agent (skill twitch-changelog-sync)
//   issues --input <changes.json> --entries <file> --date <date> --dir <dir>
//         validates the changes Claude found (analyze step) → <dir>/<i>.md issue bodies + <dir>/issues.json
//   status --issues <file> --index <i> (--number <n> | --status <pending|done|no-change|failed>)
//         updates one issue in issues.json
//   pr-body --issues <file> --entries <file> --date <date> --notes <dir> --output <file>
//         the body of the pull request of the entry (issue table, Closes, breaking changes, needs review)
//   mark  --state <file> --date <date> --result <changed|up-to-date|incomplete> [--issues <n,n>] [--pr <n>]
//         records a processed entry in the state file (kept on the branch automation/state)
//
// An entry is relevant when it links to /docs/api/, /docs/eventsub/ or /docs/authentication/ – or, when it links to
// none of them, names one of these areas.

import {appendFile, mkdir, readFile, writeFile} from "node:fs/promises";
import {pathToFileURL} from "node:url";

const FEED_URL = "https://dev.twitch.tv/docs/rss/change-log.xml";

/** Areas of the package and how a changelog entry points to them. */
const AREAS = {
    api: {
        path: "/docs/api/",
        keywords: /\b(Twitch API|Helix)\b/,
    },
    eventsub: {
        path: "/docs/eventsub/",
        keywords: /\bEventSub\b/,
    },
    authentication: {
        path: "/docs/authentication/",
        keywords: /\b(OAuth|OIDC|access token|scopes?)\b/i,
    },
};

const ENTITIES = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: "\"",
    apos: "'",
    nbsp: " ",
};

function decodeEntities(text) {
    return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, code) => {
        if (code[0] === "#") {
            const value = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
            return String.fromCodePoint(value);
        }
        return ENTITIES[code.toLowerCase()] ?? match;
    });
}

function tag(item, name) {
    const match = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
    if (!match) return "";
    return match[1].replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1").trim();
}

/** The HTML of an entry as Markdown: links, code, bold, (nested) lists and paragraphs. */
export function htmlToMarkdown(html) {
    let depth = 0;
    const markdown = html
        .replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => `[${text}](${href})`)
        .replace(/<\/?code>/g, "`")
        .replace(/<\/?(strong|b)>/g, "**")
        .replace(/<\/?(em|i)>/g, "*")
        .replace(/<(\/?)(ul|ol|li|p|br)\b[^>]*>/g, (_, closing, name) => {
            if (name === "ul" || name === "ol") {
                depth += closing ? -1 : 1;
                return "\n";
            }
            if (name === "li") return closing ? "" : `\n${"  ".repeat(Math.max(depth - 1, 0))}- `;
            return "\n";
        })
        .replace(/<[^>]+>/g, "");
    return decodeEntities(markdown)
        .split("\n")
        .map((line) => line.trimEnd())
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .replace(/\n\n(?=\s*- )/g, "\n")
        .trim();
}

/** Every entry of the feed, newest first. */
export function parseFeed(xml) {
    return xml.split("<item>").slice(1).map((item) => {
        const title = decodeEntities(tag(item, "title"));
        const html = tag(item, "description");
        const date = title.match(/\d{4}-\d{2}-\d{2}/)?.[0] ?? new Date(tag(item, "pubDate")).toISOString().slice(0, 10);
        const links = [...new Set([...html.matchAll(/href="([^"]+)"/g)]
            .map((match) => decodeEntities(match[1]))
            .map((href) => href.startsWith("/") ? `https://dev.twitch.tv${href}` : href))];
        return {
            date,
            title,
            link: tag(item, "link"),
            html,
            links,
        };
    });
}

function linksTo(entry, area) {
    return entry.links.some((link) => URL.canParse(link) && new URL(link).pathname.startsWith(area.path));
}

/** The areas an entry affects – from its links, or from its text when it links to none of them. */
export function areasOf(entry) {
    const linked = Object.entries(AREAS).filter(([, area]) => linksTo(entry, area));
    if (linked.length > 0) return linked.map(([name]) => name);
    const text = decodeEntities(entry.html.replace(/<[^>]+>/g, " "));
    return Object.entries(AREAS).filter(([, area]) => area.keywords.test(text)).map(([name]) => name);
}

/** What a change does to the package – decides the commit type and the labels. */
const KINDS = {
    docs: "docs",
    fix: "fix",
    feat: "feat",
    deprecate: "feat",
    breaking: "feat!",
};

const STATUS = {
    "pending": "⏳ pending",
    "done": "✅ done",
    "no-change": "➖ no change needed",
    "failed": "❌ failed – needs a manual fix",
};

/** An entry with everything the agent needs. */
export function toEntry(item) {
    return {
        date: item.date,
        link: item.link,
        areas: areasOf(item),
        docs: item.links.filter((link) => Object.values(AREAS).some((area) => linksTo({links: [link]}, area))),
        markdown: htmlToMarkdown(item.html),
    };
}

/** The entry as Markdown – the input of the skill twitch-changelog-sync. */
export function entryMarkdown(entry) {
    return [
        `# Twitch changelog ${entry.date}`,
        "",
        `Source: ${entry.link}`,
        `Areas: ${entry.areas.join(", ")}`,
        "",
        "## Entry",
        "",
        entry.markdown,
        "",
        "## Affected docs",
        "",
        entry.docs.length ? entry.docs.map((link) => `- ${link}`).join("\n") : "- (no direct links – check the areas)",
        "",
    ].join("\n");
}

async function readJson(file) {
    return JSON.parse(await readFile(file, "utf8"));
}

async function findEntry(file, date) {
    const entry = (await readJson(file)).find((candidate) => candidate.date === date);
    if (!entry) throw new Error(`No entry ${date} in ${file}`);
    return entry;
}

/** Checks one change of changes.json – Claude writes it, so nothing is trusted. */
export function validateChange(change, index) {
    const errors = [];
    if (!AREAS[change?.area]) errors.push(`area must be one of ${Object.keys(AREAS).join(", ")}`);
    if (!KINDS[change?.kind]) errors.push(`kind must be one of ${Object.keys(KINDS).join(", ")}`);
    if (typeof change?.title !== "string" || !change.title.trim() || change.title.length > 100) {
        errors.push("title must be 1–100 characters");
    }
    if (typeof change?.body !== "string" || !change.body.trim()) errors.push("body is required");
    if (change?.docs !== undefined && !/^https:\/\/dev\.twitch\.tv\/docs\//.test(change.docs)) {
        errors.push("docs must link to https://dev.twitch.tv/docs/");
    }
    if (errors.length) throw new Error(`changes.json[${index}]: ${errors.join("; ")}`);
    return change;
}

export function issueBody(change, entry) {
    return [
        `**Changelog:** [${entry.date}](${entry.link}) · **Area:** \`${change.area}\` · **Kind:** \`${change.kind}\``,
        ...(change.docs ? [`**Docs:** ${change.docs}`] : []),
        "",
        change.body.trim(),
        "",
        "---",
        "",
        `Found by \`twitch-changelog.yml\` – applied in the pull request of the branch \`twitch-changelog/${entry.date}\`.`,
        "",
        `<!-- twitch-changelog: ${entry.date} -->`,
        "",
    ].join("\n");
}

export function pullRequestBody(issues, entry, notes) {
    const rows = issues.map((issue) => `| #${issue.number} | ${issue.title.replace(/\|/g, "\\|")} | \`${issue.kind}\` | `
        + `${STATUS[issue.status]} |`);
    const closes = issues.filter((issue) => issue.status === "done").map((issue) => `Closes #${issue.number}`);
    const breaking = issues.filter((issue) => issue.kind === "breaking" && issue.status === "done");
    const review = [
        ...issues.filter((issue) => issue.status === "failed")
            .map((issue) => `- #${issue.number} failed – the changes of this issue are not in this pull request.`),
        ...issues.filter((issue) => notes[issue.number]).map((issue) => `- #${issue.number}: ${notes[issue.number]}`),
    ];
    return [
        `Applies the [Twitch changelog of ${entry.date}](${entry.link}) – one issue per change, one commit per issue.`,
        "",
        "| Issue | Change | Kind | Status |",
        "|-------|--------|------|--------|",
        ...rows,
        "",
        ...(breaking.length ? [
            "## Breaking changes",
            "",
            ...breaking.map((issue) => `- #${issue.number} ${issue.title}`),
            "",
        ] : []),
        ...(review.length ? ["## Needs review", "", ...review, ""] : []),
        "Merge with a **merge commit** (not squash) – the merge releases the changes to npm right away (`release.yml`).",
        "",
        ...closes,
        "",
    ].join("\n");
}

async function readState(file) {
    try {
        return JSON.parse(await readFile(file, "utf8"));
    } catch (error) {
        if (error.code === "ENOENT") return {entries: {}};
        throw error;
    }
}

async function loadFeed(file) {
    if (file) return readFile(file, "utf8");
    const response = await fetch(FEED_URL, {headers: {"User-Agent": "twitch-dev-types changelog check"}});
    if (!response.ok) throw new Error(`${FEED_URL} answered with ${response.status}`);
    return response.text();
}

async function output(values) {
    if (!process.env.GITHUB_OUTPUT) return;
    await appendFile(process.env.GITHUB_OUTPUT, Object.entries(values).map(([key, value]) => `${key}=${value}\n`).join(""));
}

function requireDate(value, name) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) throw new Error(`--${name} YYYY-MM-DD is required`);
    return value;
}

function parseArgs(argv) {
    const [command, ...rest] = argv;
    const args = {command};
    for (let i = 0; i < rest.length; i += 2) {
        if (!rest[i].startsWith("--") || rest[i + 1] === undefined) throw new Error(`Invalid argument ${rest[i]}`);
        args[rest[i].slice(2)] = rest[i + 1];
    }
    return args;
}

const COMMANDS = {
    async check(args) {
        const since = requireDate(args.since, "since");
        const state = await readState(args.state);
        const entries = parseFeed(await loadFeed(args.feed))
            .filter((item) => item.date >= since && !state.entries[item.date])
            .map(toEntry)
            .filter((entry) => entry.areas.length > 0)
            .reverse(); // oldest first
        console.log(`${entries.length} new relevant entr${entries.length === 1 ? "y" : "ies"} since ${since}`);
        entries.forEach((entry) => console.log(`- ${entry.date} (${entry.areas.join(", ")}): ${entry.link}`));
        if (args.output) await writeFile(args.output, JSON.stringify(entries, null, 4));
        await output({
            count: entries.length,
            dates: JSON.stringify(entries.map((entry) => entry.date)),
        });
    },

    async entry(args) {
        const date = requireDate(args.date, "date");
        const entry = await findEntry(args.input, date);
        await writeFile(args.output, entryMarkdown(entry));
        await output({areas: entry.areas.join(",")});
    },

    async issues(args) {
        const date = requireDate(args.date, "date");
        const entry = await findEntry(args.entries, date);
        const changes = await readJson(args.input);
        if (!Array.isArray(changes)) throw new Error(`${args.input} must be an array`);
        changes.forEach(validateChange);
        await mkdir(args.dir, {recursive: true});
        const issues = [];
        for (const [index, change] of changes.entries()) {
            await writeFile(`${args.dir}/${index}.md`, issueBody(change, entry));
            issues.push({
                index,
                title: `${change.area}: ${change.title.trim()}`,
                area: change.area,
                kind: change.kind,
                labels: ["twitch-changelog", change.area, ...(change.kind === "breaking" ? ["breaking"] : [])],
                // the commit header starts with this, e.g. "fix(eventsub)" or "feat(api)!"
                commit: KINDS[change.kind].replace(/^(\w+)(!?)$/, `$1(${change.area})$2`),
                body: `${args.dir}/${index}.md`,
                number: null,
                status: "pending",
            });
        }
        await writeFile(`${args.dir}/issues.json`, JSON.stringify(issues, null, 4));
        console.log(`${issues.length} change${issues.length === 1 ? "" : "s"} to apply`);
        issues.forEach((issue) => console.log(`- [${issue.kind}] ${issue.title}`));
        await output({count: issues.length});
    },

    async status(args) {
        const issues = await readJson(args.issues);
        const issue = issues.find((candidate) => candidate.index === Number(args.index));
        if (!issue) throw new Error(`No issue ${args.index} in ${args.issues}`);
        if (args.number) issue.number = Number(args.number);
        if (args.status) {
            if (!STATUS[args.status]) throw new Error(`--status must be one of ${Object.keys(STATUS).join(", ")}`);
            issue.status = args.status;
        }
        await writeFile(args.issues, JSON.stringify(issues, null, 4));
    },

    async "pr-body"(args) {
        const date = requireDate(args.date, "date");
        const entry = await findEntry(args.entries, date);
        const issues = (await readJson(args.issues)).filter((issue) => issue.number !== null);
        const notes = {};
        for (const issue of issues) {
            try {
                notes[issue.number] = (await readFile(`${args.notes}/${issue.number}.md`, "utf8")).trim()
                    .replace(/\s*\n\s*/g, " ");
            } catch (error) {
                if (error.code !== "ENOENT") throw error;
            }
        }
        await writeFile(args.output, pullRequestBody(issues, entry, notes));
    },

    async mark(args) {
        const date = requireDate(args.date, "date");
        if (!["changed", "up-to-date", "incomplete"].includes(args.result)) {
            throw new Error("--result changed|up-to-date|incomplete is required");
        }
        const state = await readState(args.state);
        state.entries[date] = {
            result: args.result,
            checked_at: new Date().toISOString(),
            ...(args.issues ? {issues: args.issues.split(",").filter(Boolean).map(Number)} : {}),
            ...(args.pr ? {pull_request: Number(args.pr)} : {}),
        };
        state.entries = Object.fromEntries(Object.entries(state.entries).sort(([a], [b]) => a.localeCompare(b)));
        await writeFile(args.state, `${JSON.stringify(state, null, 4)}\n`);
        console.log(`${date}: ${args.result}`);
    },
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    const args = parseArgs(process.argv.slice(2));
    const command = COMMANDS[args.command];
    if (!command) {
        console.error(`Usage: twitch-changelog.mjs <${Object.keys(COMMANDS).join("|")}> --option value …`);
        process.exitCode = 1;
    } else {
        command(args).catch((error) => {
            console.error(error.message);
            process.exitCode = 1;
        });
    }
}
