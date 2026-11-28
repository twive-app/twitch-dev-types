# Contributing Guide

Welcome to **twitch-dev-types**, a part of *[twive.app](https://twive.app)*! We appreciate your interest in
contributing to this project. To ensure a smooth collaboration, please follow the guidelines outlined below:

- [Code of Conduct](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODE_OF_CONDUCT.md)
- [Get Started](#get-started)
- [Development Environment Setup](#development-environment-setup)
- [How to Contribute](#how-to-contribute)
- [Adding or changing types](#adding-or-changing-types)
- [Codebase Structure](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md)
- [Security Policy](https://github.com/twive-app/twitch-dev-types/blob/main/.github/SECURITY.md)
- [Releasing](https://github.com/twive-app/twitch-dev-types/blob/main/.github/RELEASING.md) (for maintainers)

## Get Started
`twitch-dev-types` only contains typings – there is no runtime code to run or test. To contribute, you should have a
basic familiarity with:

- [TypeScript](https://www.typescriptlang.org) as the language, especially interfaces, enums and `Omit`
- [Node.js](https://nodejs.org) & [npm](https://www.npmjs.com) as runtime and package manager for the tooling
- [Git](https://git-scm.com) & [GitHub](https://github.com) as version control and collaboration platform
- the [Twitch Dev Docs](https://dev.twitch.tv/docs/) – the [API reference](https://dev.twitch.tv/docs/api/reference/),
  [Authentication](https://dev.twitch.tv/docs/authentication/) and the
  [EventSub reference](https://dev.twitch.tv/docs/eventsub/reference/)
- [ESLint](https://eslint.org) for code-style

## Development Environment Setup
You will need an LTS version of [Node.js](https://nodejs.org) (the CI uses Node.js 24).

1. Fork the repository on GitHub
2. Clone your forked repository to your local machine
3. Navigate to the project directory
4. Install the dependencies with:
   ```bash
   npm install
   ```
   This also installs the git hooks (husky): commitlint checks every commit message, lint-staged runs `eslint --fix` on
   the staged files.
5. You can now start making changes or adding new types!

**Scripts:**

| Script                 | Description                                                        |
|------------------------|--------------------------------------------------------------------|
| `npm run typecheck`    | `tsc --noEmit`                                                     |
| `npm run build`        | Compile to `.js` and `.d.ts` next to the sources (`tsc`)           |
| `npm run lint:check`   | ESLint (`lint:fix` to fix formatting)                              |
| `npm run lint:commits` | commitlint for every commit since `origin/main`                    |

The build output (`*.js`, `*.d.ts`, `*.map`) is ignored by git – never commit it.

## How to Contribute
- For larger changes (new categories, renames, restructurings across several files) please
  [open an issue](https://github.com/twive-app/twitch-dev-types/issues/new/choose) first so we can agree on the
  approach.
- Create a new branch from `main` for your changes.
- Keep one topic per pull request.
- Follow the existing code style and conventions (see
  [Codebase Structure](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md)).
- Write commit messages that follow the [conventional commits](https://www.conventionalcommits.org) format:
  - `type(scope): subject`, header at most 120 characters – e.g. `feat(api): add …`, `fix(eventsub): …`
  - scopes: `api`, `authentication`, `eventsub`; no scope for changes outside of them (`docs: …`, `ci: …`)
  - types: `feat`, `fix`, `refactor`, `perf`, `style`, `test`, `docs`, `build`, `chore`, `ci`, `revert`
  - A renamed or removed export, a field that becomes required or a changed type is a breaking change – mark it with
    `!` (`refactor(api)!: …`) and describe the migration in the body (`BREAKING CHANGE: …`).
  - To fix a message, use `git commit --amend` for the last commit and `git rebase -i` for older ones, then
    force-push your branch.
- Before opening a pull request, make sure these commands pass with 0 errors:
  ```bash
  npm run typecheck
  npm run lint:check     # npm run lint:fix fixes formatting
  npm run build
  npm run lint:commits   # commit messages since origin/main
  ```
  The CI runs the first three on every push and pull request.
- Open a pull request against the `main` branch of the original repository for your changes to be reviewed and merged.
- Mark your pull request as a Draft if you are still working on it.

## Adding or changing types
The [Twitch Dev Docs](https://dev.twitch.tv/docs/) are the only source of truth – every change has to match the docs
page it belongs to:

1. Find the endpoint, flow or subscription type in the docs and the file it belongs to (see
   [Where does new code go?](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md#where-does-new-code-go)).
2. Take field names, optionality, nullability and descriptions from the docs (see
   [Type Rules](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md#type-rules) and
   [Documentation Comments](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md#documentation-comments)),
   including the `@see` link to the exact anchor.
3. Export new files from the `index.ts` of their folder.
4. Mention the docs page in the pull request. When the docs are wrong or incomplete and the types deliberately differ,
   explain why – Twitch's real responses win over the docs.

## Releasing
Releases are published to npm by maintainers – the process is in
[RELEASING.md](https://github.com/twive-app/twitch-dev-types/blob/main/.github/RELEASING.md) (for maintainers).
