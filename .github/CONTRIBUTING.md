# Contributing Guide

Welcome to **twitch-dev-types**, a part of *[twive.app](https://twive.app)*! Thanks for wanting to help.

This is a package of **TypeScript types only** for the Twitch API, EventSub and Authentication. There is
no runtime code – contributing means writing and fixing types. The [Twitch Dev Docs](https://dev.twitch.tv/docs/) are
the only source of truth: every type follows the docs page it belongs to. You don't need a Twitch account, an app or
any credentials to contribute.

Every contribution is welcome – a bug report, a missing endpoint, a typo in a description or a review. You may work
with AI tools like Claude Code, too.

- [Ways to contribute](#ways-to-contribute)
- [Set up the project](#set-up-the-project)
- [Make a change, step by step](#make-a-change-step-by-step)
- [Commit messages – and why they matter](#commit-messages--and-why-they-matter)
- [What happens after you open a pull request](#what-happens-after-you-open-a-pull-request)
- [Working with Claude and other AI tools](#working-with-claude-and-other-ai-tools)
- [The automation you will see in this repository](#the-automation-you-will-see-in-this-repository)
- [Getting help](#getting-help)
- [Further reading](#further-reading)

Please follow our [Code of Conduct](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODE_OF_CONDUCT.md).

## Ways to contribute

| You want to …                              | Do this                                                                                                                                                                                                        |
|--------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| report a type that is wrong                | open a [bug report](https://github.com/twive-app/twitch-dev-types/issues/new?template=bug_report.yml) – with the link to the docs section                                                                      |
| ask for an endpoint, event, scope or field | open a [missing types issue](https://github.com/twive-app/twitch-dev-types/issues/new?template=missing_types.yml)                                                                                              |
| fix or add types yourself                  | [make a change](#make-a-change-step-by-step) and open a pull request                                                                                                                                           |
| find something to work on                  | look for issues labeled [`good first issue`](https://github.com/twive-app/twitch-dev-types/labels/good%20first%20issue) or [`help wanted`](https://github.com/twive-app/twitch-dev-types/labels/help%20wanted) |
| help without writing code                  | review open pull requests, especially the `Twitch changelog <date>` ones – check the changes against the linked docs                                                                                           |
| report a security issue                    | **don't open an issue** – follow the [Security Policy](https://github.com/twive-app/twitch-dev-types/blob/main/.github/SECURITY.md)                                                                            |

For larger changes (a new category, renames, restructuring several files) please open an issue first, so we can agree
on the approach before you spend time on it.

## Set up the project

You need [Node.js](https://nodejs.org) (an LTS version – the CI uses Node.js 24) and [Git](https://git-scm.com).
New to forks and pull requests? GitHub explains them in
[Contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project).

1. [Fork](https://github.com/twive-app/twitch-dev-types/fork) the repository – your own copy on GitHub.
2. Clone your fork and open the folder:
   ```bash
   git clone https://github.com/<your-name>/twitch-dev-types.git
   cd twitch-dev-types
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
   This also installs git hooks: every commit message is checked, and ESLint fixes the formatting of the files you
   commit.

**Commands:**

| Command                | What it does                                                                        |
|------------------------|-------------------------------------------------------------------------------------|
| `npm run typecheck`    | checks that all types compile                                                       |
| `npm run lint:check`   | checks the code style with ESLint – `npm run lint:fix` fixes most of it             |
| `npm run build`        | compiles the package (`.js` and `.d.ts` next to the sources – ignored by git)       |
| `npm run lint:commits` | checks your commit messages since `origin/main`                                     |

Never commit the build output (`*.js`, `*.d.ts`, `*.map`) or change the version in `package.json` – the release
workflow sets it.

## Make a change, step by step

1. **Create a branch** from `main`, e.g. `git switch -c add-shared-chat-session`. One topic per branch and pull
   request.
2. **Find the docs section** of what you change – the [API reference](https://dev.twitch.tv/docs/api/reference/), the
   [EventSub reference](https://dev.twitch.tv/docs/eventsub/reference/) or
   [Authentication](https://dev.twitch.tv/docs/authentication/) – and the file it belongs to:
   [Where does new code go?](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md#where-does-new-code-go)
3. **Write the types** like the docs describe them:
   - field names exactly as in the API (`broadcaster_user_id`, not `broadcasterUserId`),
   - a field is optional (`?`) unless the docs mark it as required,
   - `| null` only when the docs say the field can be null,
   - fixed values (*Possible values*) become an `enum`,
   - every type and field gets the description from the docs, and every type a `@see` link to the exact section,
   - new files are exported from the `index.ts` of their folder.

   Naming, structure and all rules with examples:
   [Codebase Structure](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md).
4. **Check your work** – all three must pass without errors:
   ```bash
   npm run typecheck
   npm run lint:check
   npm run build
   ```
5. **Commit** with a conventional commit message – see [the next section](#commit-messages--and-why-they-matter).
6. **Push** your branch to your fork and **open a pull request** against `main` of `twive-app/twitch-dev-types`. Fill
   in the template – most importantly the link to the docs section. Open it as a *Draft* while you're still working on
   it.

When the docs are wrong or incomplete and your types deliberately differ (because Twitch really sends something
else), explain it in the pull request – a real response wins over the docs.

## Commit messages – and why they matter

Releases are automatic: **the commit messages decide the next version number** of the package. So the type of commit
says what changes for the people who use the types:

```
<type>(<scope>): <what you did>
```

| Type                                                                      | Use it when …                                                                        | Next version |
|---------------------------------------------------------------------------|--------------------------------------------------------------------------------------|--------------|
| `feat`                                                                    | you add something: an endpoint, event, field, enum value, scope                      | minor        |
| `fix`                                                                     | you correct a type to match the docs (a missing `\| null`, a wrong field type)       | patch        |
| `docs`                                                                    | with a scope: you fix a description or `@see` link in the types (they ship to users) | patch        |
| `feat!`                                                                   | users have to change their code: a renamed or removed type or field, a narrower type | minor        |
| `refactor`, `style`, `test`, `build`, `chore`, `ci`, `docs` without scope | nothing changes for users                                                            | none         |

- The **scope** is the area: `api`, `eventsub` or `authentication` – leave it out for changes outside of them
  (`docs: improve the contributing guide`, `ci: …`).
- The header has at most 120 characters, in English, lower case after the colon.
- A **breaking change** gets a `!` and a footer that tells users what to do – it is still a minor version, but it
  shows up under *⚠ BREAKING CHANGES* in the release notes. (The first number, the major version, only changes for a
  complete rework of the package, which the maintainers start on purpose.)
  ```
  feat(api)!: rename the response type of Get Things

  BREAKING CHANGE: use RESTGetThingsResponseBody instead of RESTGetThingResponseBody.
  ```

Examples: `feat(api): add the Get Shared Chat Session endpoint`, `fix(eventsub): mark image as nullable in the
custom reward events`, `docs(authentication): fix the link of the device code flow`.

The git hook checks every message when you commit, and the CI checks every commit of your pull request again. To fix
a message: `git commit --amend` for the last commit, `git rebase -i` for older ones, then `git push --force` to your
branch.

## What happens after you open a pull request

1. **Checks** run automatically: ESLint, typecheck, build and the commit messages. Red checks show what to fix.
2. **Review**: a maintainer checks the changes against the docs and may ask for changes.
3. **Merge**: pull requests are merged with a *merge commit*, so each of your commits keeps its type.
4. **Release**: right after the merge the package is released to npm automatically, with the version your commits
   decide. Your pull request and the issues it closes get the label `released` and a comment with the version.

## Working with Claude and other AI tools

**Yes, you may use AI** – [Claude Code](https://code.claude.com/docs) or any other assistant. This project is
maintained with Claude itself, and the repository contains everything Claude needs to follow its conventions:

| File / folder     | What it is                                                                     |
|-------------------|--------------------------------------------------------------------------------|
| `CLAUDE.md`       | the project in short: layout, naming, type rules, JSDoc style, commit rules    |
| `.claude/skills/` | step-by-step instructions for the typical tasks – Claude picks them by itself  |

| Skill                   | For                                                                                     |
|-------------------------|-----------------------------------------------------------------------------------------|
| `twitch-docs`           | reading the Twitch Dev Docs as markdown (every page has a `.md` version)                |
| `api-types`             | Twitch API endpoints in `api/`                                                          |
| `eventsub-types`        | EventSub subscription types, events and conditions in `eventsub/`                       |
| `authentication-types`  | OAuth2 / OIDC flows and scopes in `authentication/`                                     |
| `docs-sync`             | comparing a whole area with the docs field by field and fixing the differences          |
| `twitch-changelog-sync` | applying one entry of the [Twitch changelog](https://dev.twitch.tv/docs/change-log/)    |

**How to start:** after `npm install`, run `claude` in the project folder and describe what you want:

- `Add the Get Shared Chat Session endpoint`
- `/eventsub-types add version 2 of channel.chat.message`
- `/docs-sync check the moderation category of the API`
- `/twitch-changelog-sync 2026-11-24`

Claude reads the docs, writes the types, runs the checks and suggests commit messages. It doesn't commit or push
unless you ask it to.

**You stay responsible:**

- You are the author of the pull request. Read every change and check it against the docs section – you should be
  able to explain it in the review.
- Keep it small: one topic, nothing the task doesn't need. `package.json`, configs and workflows only when that is the
  topic.
- Never paste tokens, client secrets or other credentials into a prompt. Personal Claude settings belong in
  `.claude/settings.local.json` (ignored by git).
- Tick the AI checkbox in the pull request template. It isn't held against you – it helps the review.
  `Co-Authored-By` lines of your tool are fine.

**Other assistants** (Copilot, Cursor, …): point them to `CLAUDE.md` and the skill files – the same rules apply.

## The automation you will see in this repository

A workflow checks the [Twitch changelog](https://dev.twitch.tv/docs/change-log/) every day and applies changes with
Claude. You will see:

| You see …                                                     | What it is                                                                                                         |
|---------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------|
| issues labeled `twitch-changelog`                             | one change from the Twitch changelog that the types need – opened by the automation                                |
| pull requests `Twitch changelog <date>`                       | all changes of one changelog entry, one commit per issue – merged automatically unless they need a review          |
| a `twitch-changelog` issue with `help wanted`                 | the automation couldn't apply it – a good first issue, the issue says exactly what to change                       |
| the label `claude` on an issue                                | a maintainer asked Claude to check it – you'll get a pull request or an answer. Only maintainers can add it        |
| `chore(release): vX.Y.Z` commits                              | the release workflow setting the new version                                                                       |

You don't have to coordinate with the automation: it always compares the docs with the current `main`. If you fix
something first, it simply finds nothing left to do. How everything works:
[Automation](https://github.com/twive-app/twitch-dev-types/blob/main/.github/AUTOMATION.md).

## Getting help

Stuck or unsure? Ask in your issue or pull request – there are no wrong questions. For questions about the Twitch API
itself, the [Twitch Developer Forums](https://discuss.dev.twitch.com) and the
[Twitch Dev Docs](https://dev.twitch.tv/docs/) are the better place.

## Further reading

- [Codebase Structure](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md) – folders, naming,
  type rules, documentation comments
- [Automation](https://github.com/twive-app/twitch-dev-types/blob/main/.github/AUTOMATION.md) – from the Twitch
  changelog to npm
- [Releasing](https://github.com/twive-app/twitch-dev-types/blob/main/.github/RELEASING.md) – versions and releases
  (for maintainers)
- [Security Policy](https://github.com/twive-app/twitch-dev-types/blob/main/.github/SECURITY.md)
- [Code of Conduct](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODE_OF_CONDUCT.md)
