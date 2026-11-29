// Turns a GitHub release into a Discord webhook message. No dependencies – Node.js >= 22.
// Used by .github/workflows/release.yml after semantic-release created a new release:
//
//   gh release view <tag> --json tagName,body,url,publishedAt > release.json
//   node .github/scripts/discord-release.mjs release.json > message.json
//
// The message is one embed: "<package> <tag>" linking to the GitHub release, the generated release notes (without the
// version heading, sections in bold) and the install command. Notes longer than Discord allows are cut at a line
// break and link to the full notes on GitHub. Mentions in the notes never ping anyone.

import {readFile} from "node:fs/promises";

const DESCRIPTION_LIMIT = 4096; // Discord: characters in an embed description
const COLOR = 0x9146ff; // Twitch purple

const [file] = process.argv.slice(2);

if (!file) {
    console.error("Usage: node discord-release.mjs <release.json>");
    process.exit(1);
}

const release = JSON.parse(await readFile(file, "utf8"));
const {name: packageName} = JSON.parse(await readFile(new URL("../../package.json", import.meta.url), "utf8"));
const version = release.tagName.replace(/^v/, "");

/**
 * The release notes for Discord: without the version heading (the embed title shows it), with the sections
 * ("### Features") in bold.
 *
 * @param {string} body The body of the GitHub release
 * @returns {string}
 */
function formatNotes(body) {
    return body
        .split("\n")
        .filter((line) => !/^#{1,2} /.test(line))
        .map((line) => line.replace(/^#{3,} (.+)$/, "**$1**"))
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

/**
 * Cuts the notes at a line break so they fit into the embed and links to the full notes.
 *
 * @param {string} notes The formatted notes
 * @param {string} url The URL of the GitHub release
 * @returns {string}
 */
function fit(notes, url) {
    if (notes.length <= DESCRIPTION_LIMIT) return notes;

    const more = `\n\n… [Full release notes on GitHub](${url})`;
    const cut = notes.slice(0, DESCRIPTION_LIMIT - more.length);
    const lineBreak = cut.lastIndexOf("\n");

    return (lineBreak > 0 ? cut.slice(0, lineBreak) : cut).trimEnd() + more;
}

const notes = formatNotes(release.body ?? "") || "Maintenance release without notable changes.";

const message = {
    allowed_mentions: {parse: []},
    embeds: [
        {
            title: `${packageName} ${release.tagName}`,
            url: release.url,
            description: fit(notes, release.url),
            color: COLOR,
            timestamp: release.publishedAt,
            footer: {text: `npm install ${packageName}@${version}`},
        },
    ],
};

process.stdout.write(JSON.stringify(message));
