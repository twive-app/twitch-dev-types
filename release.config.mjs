// semantic-release – see .github/RELEASING.md.
//
// The major version (X in vX.Y.Z) only changes for a complete rework of the package, never on its own: breaking
// changes are released as a minor version. A major release is started on purpose – release.yml sets
// RELEASE_MAJOR=true for "[major]" in the merge commit or the "major" input of a manual run.
const major = process.env.RELEASE_MAJOR === "true";

// The templates of conventional-changelog-conventionalcommits v9 with two changes: the heading reads
// "Changelog for vX.Y.Z (YYYY-MM-DD)" and there is no "⚠" in front of "BREAKING CHANGES". The commit and footer
// partials stay the preset's own.
const headerPartial = `## Changelog for {{#if @root.linkCompare~}}
  [v{{version}}]({{@root.host}}/{{@root.owner}}/{{@root.repository}}/compare/{{previousTag}}...{{currentTag}})
{{~else~}}
  v{{version}}
{{~/if}}
{{~#if title}} "{{title}}"
{{~/if}}
{{~#if date}} ({{date}})
{{/if}}
`;

const mainTemplate = `{{> header}}
{{#if noteGroups}}
{{#each noteGroups}}

### {{title}}

{{#each notes}}
* {{#if commit.scope}}**{{commit.scope}}:** {{/if}}{{text}}
{{/each}}
{{/each}}
{{/if}}
{{#each commitGroups}}

{{#if title}}
### {{title}}

{{/if}}
{{#each commits}}
{{> commit root=@root}}
{{/each}}
{{/each}}
{{> footer}}
`;

/**
 * Removes git trailers ("Co-Authored-By: …", "Signed-off-by: …") from the breaking change notes – the commit parser
 * adds every line below the "BREAKING CHANGE:" footer to the note.
 *
 * @param {object} context The template context of conventional-changelog-writer
 * @returns {object}
 */
function removeTrailers(context) {
    return {
        ...context,
        noteGroups: context.noteGroups.map((group) => ({
            ...group,
            notes: group.notes.map((note) => ({
                ...note,
                text: note.text.replace(/^[\w-]+-by: .*$/gim, "").trim(),
            })),
        })),
    };
}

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
            writerOpts: {
                headerPartial,
                mainTemplate,
                finalizeContext: removeTrailers,
            },
            presetConfig: {
                // Hidden types still need a section: their breaking changes are listed anyway, under that heading.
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
                        section: "Code Refactoring",
                        hidden: true
                    },
                    {
                        type: "style",
                        section: "Styles",
                        hidden: true
                    },
                    {
                        type: "test",
                        section: "Tests",
                        hidden: true
                    },
                    {
                        type: "build",
                        section: "Build System",
                        hidden: true
                    },
                    {
                        type: "chore",
                        section: "Chores",
                        hidden: true
                    },
                    {
                        type: "ci",
                        section: "Continuous Integration",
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
            // No "included in version …" comment on Dependabot pull requests – only on issues and the other ones.
            successCommentCondition: "<% return issue.user?.login !== 'dependabot[bot]'; %>",
        }],
    ],
};
