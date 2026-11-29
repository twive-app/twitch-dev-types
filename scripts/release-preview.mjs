// Shows the version and the release notes the next release would get – offline, from the local git history and the
// same plugins and rules as release.yml (release.config.mjs). No GitHub token, no npm, nothing is pushed or published.
//
//   npm run release:preview              commits since the last tag on HEAD
//   npm run release:preview -- --major   as a major release ("[major]" in the merge commit, or the "major" input)
//
// Run it on the branch you are about to merge to see what its merge into main releases.

import {execFileSync} from "node:child_process";

const major = process.argv.includes("--major");
process.env.RELEASE_MAJOR = String(major);

const {default: config} = await import(new URL("../release.config.mjs", import.meta.url).href);
const {analyzeCommits} = await import("@semantic-release/commit-analyzer");
const {generateNotes} = await import("@semantic-release/release-notes-generator");

/**
 * The options of a plugin in release.config.mjs.
 *
 * @param {string} name The name of the plugin
 * @returns {object}
 */
function pluginConfig(name) {
    const plugin = config.plugins.find((entry) => (Array.isArray(entry) ? entry[0] : entry) === name);
    return Array.isArray(plugin) ? plugin[1] : {};
}

/**
 * Runs git and returns its output.
 *
 * @param {...string} args The arguments
 * @returns {string}
 */
function git(...args) {
    return execFileSync("git", args, {encoding: "utf8"}).trim();
}

const lastTag = git("describe", "--tags", "--abbrev=0", "--match", "v[0-9]*");
const lastVersion = lastTag.replace(/^v/, "");
const commits = git("log", "--format=%H%x1f%B%x1e", `${lastTag}..HEAD`)
    .split("\x1e")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
        const [hash, message] = entry.split("\x1f");
        return {hash, message, commit: {short: hash.slice(0, 7)}};
    });

const logger = {log() {}, info() {}, warn: console.warn, error: console.error, success() {}};
const context = {
    cwd: process.cwd(),
    env: process.env,
    logger,
    commits,
    lastRelease: {gitTag: lastTag, version: lastVersion},
    options: {repositoryUrl: git("remote", "get-url", "origin"), tagFormat: config.tagFormat},
};

const type = await analyzeCommits(pluginConfig("@semantic-release/commit-analyzer"), context);

console.log(`Last release: ${lastTag} – ${commits.length} commits since${major ? " – as a major release" : ""}`);

if (!type) {
    console.log("No release: none of the commits is releasable.");
    process.exit(0);
}

const [x, y, z] = lastVersion.split(".").map(Number);
const version = {major: `${x + 1}.0.0`, minor: `${x}.${y + 1}.0`, patch: `${x}.${y}.${z + 1}`}[type];
const notes = await generateNotes(pluginConfig("@semantic-release/release-notes-generator"), {
    ...context,
    nextRelease: {type, version, gitTag: `v${version}`},
});

console.log(`Next release: v${version} (${type})\n`);
console.log(notes);
