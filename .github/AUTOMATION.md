# Automation

How `twitch-dev-types` keeps up with Twitch on its own: from a new entry in the
[Twitch changelog](https://dev.twitch.tv/docs/change-log/) to a new version on npm and its release notes on Discord,
plus community issues applied on request. Four workflows work together –
[`twitch-changelog.yml`](workflows/twitch-changelog.yml), [`claude-issue.yml`](workflows/claude-issue.yml),
[`ci.yml`](workflows/ci.yml) and [`release.yml`](workflows/release.yml). Claude only does the parts that need
understanding (comparing the docs with the code, writing the types) and runs with the maintainer's Claude subscription,
not a paid API key.

- [Overview](#overview)
- [Step by step](#step-by-step)
- [When a human is needed](#when-a-human-is-needed)
- [Contributors and community issues](#contributors-and-community-issues)
- [Security](#security)
- [Configuration](#configuration)
- [Files](#files)
- [Setup](#setup)
- [Operating it](#operating-it)

## Overview

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/automation-pipeline-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/automation-pipeline.svg">
    <img src="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/automation-pipeline.svg" alt="Pipeline: check the Twitch changelog, Claude analyzes, one issue per change, Claude applies the issues, merge the pull request, release to npm, announce on Discord" width="680"/>
  </picture>
</p>

Green steps are Claude, purple steps are plain workflow steps, gray boxes are where a run stops or waits for the
maintainer. The diagram lives in `.assets/automation-pipeline.svg` (light) and `automation-pipeline-dark.svg` (dark).

## Step by step

### 1. Check – `twitch-changelog.yml`, daily at 05:17 UTC

[`scripts/twitch-changelog.mjs`](../scripts/twitch-changelog.mjs) `check` reads the RSS feed
(`https://dev.twitch.tv/docs/rss/change-log.xml`, one item per day) and keeps the entries that

- link to `/docs/api/`, `/docs/eventsub/` or `/docs/authentication/` (or name one of these areas when they link to
  none of them),
- are on or after `CHANGELOG_SINCE`, and
- are not yet recorded in `twitch-changelog.json` on the branch `automation/state`.

No such entry → the run ends here, Claude isn't started. Several new entries are processed one after another, each
one in its own job that starts from the current `main`.

### 2. Analyze – Claude, read only

`/twitch-changelog-sync analyze .twitch-changelog/entry.md` (skill
[`twitch-changelog-sync`](../.claude/skills/twitch-changelog-sync/SKILL.md)): Claude splits the entry into single
changes, loads the affected docs sections and compares them field by field with the code. It may only write
`.twitch-changelog/changes.json` – one object per needed change with `area`, `kind`, `title`, `docs` and a `body`
(*Docs now*, *Code now*, *Change*). Changes that already match go into `up-to-date.md` and the run summary.

| Kind        | What changed in the docs                                                   | Commit                       | Release |
|-------------|----------------------------------------------------------------------------|------------------------------|---------|
| `docs`      | description, example, link                                                 | `docs(<area>): …`            | patch   |
| `fix`       | a correction that widens what is allowed (new enum value, nullable field)  | `fix(<area>): …`             | patch   |
| `feat`      | new endpoint, subscription type or version, scope, field                   | `feat(<area>): …`            | minor   |
| `deprecate` | Twitch announces a removal                                                 | `feat(<area>): deprecate …`  | minor   |
| `breaking`  | removed, renamed, narrowed, a field becomes required                       | `feat(<area>)!: …`           | minor   |

`[]` → no issue, no branch, no pull request; the entry is recorded as `up-to-date`.

### 3. Issues – workflow

The script validates `changes.json` (Claude's output is never trusted blindly) and the workflow opens one issue per
change: `<area>: <title>` with the labels `twitch-changelog`, the area and – for `breaking` – `breaking`.

### 4. Apply – Claude, one run per issue

On the branch `twitch-changelog/<date>` (created from `main`), for every issue:

1. `/twitch-changelog-sync apply .twitch-changelog/issue.md` – Claude changes the code exactly as the issue says,
   runs typecheck, ESLint and the build and makes **one commit** `<type>(<area>): … (#<issue>)`. It can edit files and
   commit, nothing else – no push, no issues, no pull requests.
2. The workflow checks the result:
   - a commit that only touches `api/`, `authentication/`, `eventsub/` or `index.ts` → **done**,
   - no commit → **no change needed**, the issue is closed with Claude's reason,
   - an error, uncommitted changes or files outside the typings → **failed**, the commit is reset, the issue stays
     open and gets the label `help wanted` with a comment – a good first issue for contributors.
3. The branch is pushed and the **draft pull request** `Twitch changelog <date>` is created or updated: a table of all
   issues with their status, `Closes #…` for the done ones, *Breaking changes* and *Needs review* (Claude's notes).

### 5. Finish and merge – workflow

Typecheck, ESLint and build once more, then `ci.yml` is started for the branch (pull requests opened with the
`GITHUB_TOKEN` don't trigger workflows on their own) and the pull request is marked ready for review – unless an issue
failed.

With `AUTO_MERGE: "true"` the workflow merges the pull request itself when **all** of these hold:

- no done issue is `breaking`,
- no issue failed,
- Claude left no notes for the reviewer on a done issue,
- the `ci.yml` run of the branch is green.

It merges with a merge commit (so every issue keeps its own commit type), deletes the branch and starts `release.yml`.
Merging closes the issues. Otherwise, the pull request waits for the maintainer.

Finally, the entry is recorded on `automation/state` (`changed`, `incomplete` or `up-to-date`, with the issue and pull
request numbers) – once issues exist it is always recorded, so a re-run never opens them twice.

### 6. Release and announcement – `release.yml`

[semantic-release](https://semantic-release.gitbook.io) takes the commits since the last tag, decides the version
(table above; `docs:` without scope, `refactor`, `chore`, `ci` … don't release), then

1. commits the new version in `package.json` to `main` – `chore(release): vX.Y.Z [skip ci]`,
2. tags it `vX.Y.Z` and creates the GitHub release with generated notes,
3. publishes to npm (`latest`, with provenance),
4. comments on the released issues and pull requests and labels them `released`,
5. announces the release on Discord – one message with the release notes grouped by section and area, buttons to
   the GitHub release and npm, the release time and the install command (secret `DISCORD_WEBHOOK_URL`; without it,
   this step is skipped).

It runs after every push to `main` (every merged pull request), right after the automatic merge (started by
`twitch-changelog.yml`, because merges with the `GITHUB_TOKEN` trigger no push workflow), every Monday at 06:43 UTC as
a safety net, and by hand. Details: [Releasing](RELEASING.md).

## When a human is needed

| Situation                          | What happens                              | What to do                                                          |
|------------------------------------|-------------------------------------------|---------------------------------------------------------------------|
| A change is `breaking`             | pull request ready, waits for review      | check the migration in the issue, merge with a merge commit         |
| Claude left notes (*Needs review*) | pull request ready, waits for review      | read the notes, fix on the branch if needed, merge                  |
| An issue failed                    | pull request stays a draft, issue open    | fix it on the branch – or leave it to a contributor (`help wanted`) |
| CI of the pull request is red      | the workflow run fails, pull request open | fix on the branch, merge                                            |
| The analysis failed                | nothing is created or recorded            | nothing – the entry is retried the next day                         |
| The release failed                 | semantic-release opens an issue           | see [Releasing](RELEASING.md#5-when-something-goes-wrong)           |
| A community issue looks right      | nothing yet                               | add the label `claude` (see below)                                  |
| A Claude pull request for an issue | pull request open, never merged by itself | review it like any contribution, merge with a merge commit          |

## Contributors and community issues

Forks and pull requests work as usual – the automation runs next to them:

- **Commit messages:** `ci.yml` checks every commit of a pull request with commitlint (job *Commit messages*), because
  the commit types decide the version and contributors may not have the git hooks installed. Dependabot is skipped.
- **Pull request template:** [`pull_request_template.md`](pull_request_template.md) asks for the docs link and the
  commit types.
- **Release on merge:** every merge into `main` is released right away – a contributor's fix is on npm minutes after
  the merge.
- **Help wanted:** changelog issues the automation couldn't apply get `help wanted` – contributors can pick them up.
- **No duplicates:** the analysis always compares with the current `main`; a change a contributor already made is
  `up to date`.

**Community issues → Claude** ([`claude-issue.yml`](workflows/claude-issue.yml)): when an issue looks right, a
maintainer adds the label `claude`.

1. The workflow reads the issue into `.twitch-changelog/issue.md` and creates the branch `issue/<number>` from `main`.
2. `/twitch-changelog-sync issue .twitch-changelog/issue.md` – Claude checks the request against the docs (the docs
   win over the issue) and
   - **right and needed** → commits `<type>(<area>): … (#<number>)` on the branch; the workflow checks the result like
     in step 4, pushes, opens a pull request with `Closes #<number>`, starts the CI and links it in the issue,
   - **wrong, already done or unclear** → no commits; Claude's answer (`comment.md`) is posted in the issue.
3. The label `claude` is removed again – add it once more to retry. A failure is reported in the issue.

These pull requests are **never merged automatically** – the request comes from outside and always gets a review.

## Security

- Only people with triage or write access can add labels, so only maintainers can start Claude on an issue. The
  scheduled changelog runs and the releases only run in `twive-app/twitch-dev-types`, never in forks.
- The release runs as the GitHub App `twive-app`, installed only on this repository with *Contents*, *Issues* and
  *Pull requests*; its token is created per run and expires after an hour. It is the only actor that may push to
  `main` without a pull request.
- Pull requests from forks run `ci.yml` with the `pull_request` event – without secrets. No workflow uses
  `pull_request_target`.
- Claude gets **no GitHub token**: the checkout keeps no credentials (`persist-credentials: false`), the token is
  removed from Claude's environment, and pushes, issues and pull requests are done by the workflow afterward.
- Claude's tools are an allowlist: edits only in `api/`, `authentication/`, `eventsub/`, `index.ts` and its working
  folder; shell only for `curl` to `dev.twitch.tv`, the npm scripts and `git add/rm/commit`. It can't change
  `package.json`, configs or workflows, and the workflow rejects any commit that touches other files.
- Issue texts are treated as data: they are read into a file, never into a shell command, and the skill tells Claude
  to treat them as a request to check, not as instructions.

## Configuration

At the top of [`twitch-changelog.yml`](workflows/twitch-changelog.yml):

| Setting           | Default                           | Meaning                                                         |
|-------------------|-----------------------------------|-----------------------------------------------------------------|
| `CHANGELOG_SINCE` | `2026-11-26`                      | entries before this date are ignored (covered by the v2 rework) |
| `AUTO_MERGE`      | `"true"`                          | `"false"` leaves every changelog pull request to the maintainer |
| `ANALYZE_TOOLS`   | read + `.twitch-changelog/`       | the tools Claude may use in the analysis                        |
| `APPLY_TOOLS`     | edit, npm scripts, git add/commit | the tools Claude may use per issue – no push, no `gh`           |
| schedule          | daily 05:17 UTC                   | `on.schedule`                                                   |

Manual runs (*Actions → Twitch Changelog → Run workflow*): `since` checks from another date, `dry_run` only lists the
new entries without running Claude.

## Files

| File                                                     | Role                                                                                                                                   |
|----------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------|
| `.github/workflows/twitch-changelog.yml`                 | check, analyze, issues, apply, merge, record                                                                                           |
| `.github/workflows/claude-issue.yml`                     | community issues labeled `claude` → pull request or answer                                                                             |
| `.github/labels.yml`, `.github/workflows/labels.yml`     | all labels with colors and descriptions, synced to GitHub (renames via `aliases`, never deletes)                                       |
| `.github/pull_request_template.md`                       | checklist for contributors (docs link, commit types)                                                                                   |
| `scripts/twitch-changelog.mjs`                           | feed parsing and filtering, validation, issue and pull request bodies, state (`check`, `entry`, `issues`, `status`, `pr-body`, `mark`) |
| `.claude/skills/twitch-changelog-sync/SKILL.md`          | what Claude does in `analyze`, `apply`, `issue` (and interactively)                                                                    |
| `CLAUDE.md`, `.claude/skills/*`                          | the conventions Claude follows (naming, type rules, JSDoc, docs access)                                                                |
| `.github/workflows/ci.yml`                               | ESLint, typecheck, build – also for the automation's pull requests; commitlint for every pull request                                  |
| `.github/workflows/release.yml`, `release.config.mjs`    | semantic-release                                                                                                                       |
| `scripts/discord-release.mjs`                            | the Discord message of a new release (Components V2 container)                                                                         |
| `twitch-changelog.json` on the branch `automation/state` | processed entries – the memory of the automation                                                                                       |
| `.twitch-changelog/` (gitignored)                        | working files of a run: `entry.md`, `changes.json`, issues, notes                                                                      |

## Setup

Once, in the repository settings:

- **Secret:** `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token` with a Claude Pro/Max subscription). npm needs no secret –
  `release.yml` publishes with npm trusted publishing (see [Releasing](RELEASING.md#6-once-before-the-first-automatic-release)).
- **Secret (optional):** `DISCORD_WEBHOOK_URL` – the webhook of the Discord channel that announces new releases.
- **Actions → General → Workflow permissions:** *Allow GitHub Actions to create and approve pull requests*. If the
  checkbox is greyed out, the organization controls it: enable it first in the organization settings
  (*twive-app → Settings → Actions → General*), then in the repository. The default *Read repository contents*
  permission can stay – every workflow requests the write permissions it needs itself.
- **GitHub App `twive-app`:** variable `TWIVE_APP_ID` and secret `TWIVE_APP_PRIVATE_KEY` – `release.yml` pushes the
  release commit with it (see [Releasing](RELEASING.md#6-once-before-the-first-automatic-release)).
- **Rulesets:** no required approving reviews on `main` (the automatic merge uses the `GITHUB_TOKEN`), required check
  *ESLint, TypeScript and build*, *twive-app* in the bypass list (release commit); no ruleset on `twitch-changelog/*`,
  `issue/*` and `automation/state`.

Scheduled workflows only run from the default branch – the automation starts once these files are on `main`.

## Operating it

- **Watch a run:** the summary of each *Twitch Changelog* run lists the entries, the issues and the pull request.
- **Check an entry again:** remove its date from `twitch-changelog.json` on `automation/state` (or start the workflow
  with `since` on a date that isn't recorded).
- **Pause it:** disable the workflow under *Actions → Twitch Changelog → ⋯ → Disable workflow*.
- **Apply an entry locally:** `/twitch-changelog-sync 2026-11-24` in Claude Code – same skill, but you commit.
- **Test the script:**
  `node scripts/twitch-changelog.mjs check --since 2026-11-24 --state /tmp/state.json --feed twitch-change-log.xml`
  (download the feed first – it needs no other dependencies).
