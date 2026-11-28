// semantic-release – see .github/RELEASING.md.
//
// The major version (X in vX.Y.Z) only changes for a complete rework of the package, never on its own: breaking
// changes are released as a minor version. A major release is started on purpose – release.yml sets
// RELEASE_MAJOR=true for "[major]" in the merge commit or the "major" input of a manual run.
const major = process.env.RELEASE_MAJOR === "true";

const releaseRules = major
    // Every commit counts as major: the next version is (X + 1).0.0.
    ? [{
        release: "major"
    }]
    : [
        {
            breaking: true,
            release: "minor"
        },
        // JSDoc ships in the .d.ts files – a fixed description is a patch.
        {
            type: "docs",
            scope: "api",
            release: "patch"
        },
        {
            type: "docs",
            scope: "authentication",
            release: "patch"
        },
        {
            type: "docs",
            scope: "eventsub",
            release: "patch"
        },
    ];

export default {
    branches: ["main"],
    tagFormat: "v${version}",
    plugins: [
        ["@semantic-release/commit-analyzer", {
            preset: "conventionalcommits",
            releaseRules,
        }],
        ["@semantic-release/release-notes-generator", {
            preset: "conventionalcommits",
            presetConfig: {
                types: [
                    {
                        type: "feat",
                        section: "Features"
                    },
                    {
                        type: "fix",
                        section: "Bug Fixes"
                    },
                    {
                        type: "perf",
                        section: "Performance"
                    },
                    {
                        type: "docs",
                        section: "Documentation"
                    },
                    {
                        type: "refactor",
                        hidden: true
                    },
                    {
                        type: "style",
                        hidden: true
                    },
                    {
                        type: "test",
                        hidden: true
                    },
                    {
                        type: "build",
                        hidden: true
                    },
                    {
                        type: "chore",
                        hidden: true
                    },
                    {
                        type: "ci",
                        hidden: true
                    },
                ],
            },
        }],
        "@semantic-release/npm",
        ["@semantic-release/git", {
            assets: ["package.json"],
            message: "chore(release): v${nextRelease.version} [skip ci]",
        }],
        ["@semantic-release/github", {
            releasedLabels: ["released"],
        }],
    ],
};
