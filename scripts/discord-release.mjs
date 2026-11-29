// Turns a GitHub release into a Discord webhook message with Components V2. No dependencies – Node.js >= 22.
// Used by .github/workflows/release.yml after semantic-release created a new release:
//
//   gh release view <tag> --json tagName,body,url,publishedAt > release.json
//   node scripts/discord-release.mjs release.json > message.json
//   curl … "<webhook url>?with_components=true"   (without it, Discord ignores the components of a webhook)
//
// The message is one container: "<package> <tag>" as the heading linking to the GitHub release, the release notes, link
// buttons to GitHub and npm and a footer with the release time (a Discord timestamp – every reader sees their own time
// zone) and the installation command. The notes are regrouped – each section of semantic-release ("Features", "Bug
// Fixes" …) is a "##" heading, each scope below it ("API", "EventSub" …) a "###" heading, the changes are bullets
// without the scope. Notes longer than Discord allows are cut at a line break and link to the full notes. With
// DISCORD_PING_ROLE_ID set, that role is pinged above the container – it is the only mention that pings, mentions in
// the notes never ping anyone.

import {readFile} from "node:fs/promises";

const TEXT_LIMIT = 4000; // Discord: characters of all text displays in one message
const IS_COMPONENTS_V2 = 1 << 15;

// Discord component types
const ACTION_ROW = 1;
const BUTTON = 2;
const TEXT_DISPLAY = 10;
const SEPARATOR = 14;
const CONTAINER = 17;
const LINK_BUTTON_STYLE = 5;

// The scopes in this order and with these names, the others alphabetically after them, changes without a scope last.
const SCOPES = {api: "API", eventsub: "EventSub", authentication: "Authentication"};
const NO_SCOPE = "General";

// The role to ping (optional, variable DISCORD_PING_ROLE_ID in release.yml) – a Discord ID is a number
const roleId = process.env.DISCORD_PING_ROLE_ID?.trim() || undefined;

if (roleId && !/^\d+$/.test(roleId)) {
    console.error(`DISCORD_PING_ROLE_ID is not a Discord ID: ${roleId}`);
    process.exit(1);
}

const [file] = process.argv.slice(2);

if (!file) {
    console.error("Usage: node discord-release.mjs <release.json>");
    process.exit(1);
}

const release = JSON.parse(await readFile(file, "utf8"));
const {name: packageName} = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const version = release.tagName.replace(/^v/, "");
const npmUrl = `https://www.npmjs.com/package/${packageName}/v/${version}`;
const publishedAt = Math.floor(Date.parse(release.publishedAt) / 1000);

/**
 * The name of a scope as a heading.
 *
 * @param {string} scope The scope of the commits, e.g. "eventsub"
 * @returns {string}
 */
function scopeName(scope) {
    if (scope === NO_SCOPE) return NO_SCOPE;
    return SCOPES[scope] ?? scope.charAt(0).toUpperCase() + scope.slice(1);
}

/**
 * The order of two scopes: the known ones first (in SCOPES order), then the others alphabetically, no scope last.
 *
 * @param {string} a A scope
 * @param {string} b Another scope
 * @returns {number}
 */
function compareScopes(a, b) {
    const known = Object.keys(SCOPES);
    const rank = (scope) => (scope === NO_SCOPE ? known.length + 1 : known.includes(scope) ? known.indexOf(scope) : known.length);
    return rank(a) - rank(b) || a.localeCompare(b);
}

/**
 * The release notes for Discord, regrouped by section and scope. The version heading is left out (the header shows
 * it).
 *
 * @param {string} body The body of the GitHub release (semantic-release, preset conventional commits)
 * @returns {string}
 */
function formatNotes(body) {
    /** @type {{title: string, scopes: Map<string, string[]>}[]} */
    const sections = [];
    let last = null;

    for (const line of body.split("\n")) {
        const heading = line.match(/^#{3,} (.+)$/);
        const item = line.match(/^[*-] (?:\*\*([^*]+):\*\* )?(.+)$/);

        if (/^#{1,2} /.test(line)) continue;

        if (heading) {
            sections.push({title: heading[1].trim(), scopes: new Map()});
            last = null;
        } else if (item && sections.length > 0) {
            const {scopes} = sections.at(-1);
            const scope = item[1]?.trim() ?? NO_SCOPE;
            if (!scopes.has(scope)) scopes.set(scope, []);
            last = scopes.get(scope);
            last.push(item[2].trim());
        } else if (line.trim() && last) {
            // A change that runs over several lines (breaking change notes)
            last[last.length - 1] += ` ${line.trim()}`;
        }
    }

    return sections
        .filter(({scopes}) => scopes.size > 0)
        .map(({title, scopes}) => {
            const groups = [...scopes.keys()]
                .sort(compareScopes)
                .map((scope) => `### ${scopeName(scope)}\n${scopes.get(scope).map((change) => `- ${change}`).join("\n")}`);
            return `## ${title.replace(/^⚠\s*/, "")}\n${groups.join("\n")}`;
        })
        .join("\n");
}

/**
 * Cuts the notes at a line break so they fit into the message and links to the full notes.
 *
 * @param {string} notes The formatted notes
 * @param {number} limit The characters left for the notes
 * @returns {string}
 */
function fit(notes, limit) {
    if (notes.length <= limit) return notes;

    const more = `\n\n… [Full release notes on GitHub](${release.url})`;
    const cut = notes.slice(0, limit - more.length);
    const lineBreak = cut.lastIndexOf("\n");

    return (lineBreak > 0 ? cut.slice(0, lineBreak) : cut).trimEnd() + more;
}

const header = `# [${packageName} ${release.tagName}](${release.url})`;
const time = Number.isNaN(publishedAt) ? "" : `<t:${publishedAt}:f> · `;
const footer = `-# ${time}\`npm install ${packageName}@latest\``;
const ping = roleId ? `<@&${roleId}>` : "";
const notes = fit(
    formatNotes(release.body ?? "") || "Maintenance release without notable changes.",
    TEXT_LIMIT - header.length - footer.length - ping.length,
);

const container = {
    type: CONTAINER,
    components: [
        {
            type: TEXT_DISPLAY,
            content: header
        },
        {
            type: SEPARATOR,
            divider: true,
            spacing: 1
        },
        {
            type: TEXT_DISPLAY,
            content: notes
        },
        {
            type: SEPARATOR,
            divider: true,
            spacing: 1
        },
        {
            type: ACTION_ROW,
            components: [
                {
                    type: BUTTON,
                    style: LINK_BUTTON_STYLE,
                    label: "Release notes",
                    url:
                    release.url
                },
                {
                    type: BUTTON,
                    style: LINK_BUTTON_STYLE,
                    label: "npm",
                    url: npmUrl
                },
            ],
        },
        {
            type: TEXT_DISPLAY,
            content: footer
        },
    ],
};

const message = {
    flags: IS_COMPONENTS_V2,
    // Only the role pings – never @everyone, users or roles named in the notes.
    allowed_mentions: {
        parse: [],
        roles: roleId ? [roleId] : [],
    },
    components: ping
        ? [
            {
                type: TEXT_DISPLAY,
                content: ping
            },
            container,
        ]
        : [container],
};

process.stdout.write(JSON.stringify(message));
