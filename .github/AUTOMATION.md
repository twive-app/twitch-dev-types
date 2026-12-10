# Automation

How `twitch-dev-types` keeps up with Twitch on its own: from a new entry in the
[Twitch changelog](https://dev.twitch.tv/docs/change-log/) to a new version on npm, plus community issues applied on
request. Claude only does the parts that need understanding – comparing the docs with the code and writing the types –
and runs with the maintainer's Claude subscription, not a paid API key. Everything else is plain workflow steps.

Setting it up and operating it is described in [Releasing](RELEASING.md).

- [Overview](#overview)
- [Step by step](#step-by-step)
- [When a human is needed](#when-a-human-is-needed)
- [Contributors and community issues](#contributors-and-community-issues)
- [Security](#security)

## Overview

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/automation-pipeline-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/automation-pipeline.svg">
    <img src="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/automation-pipeline.svg" alt="Pipeline: check the Twitch changelog, Claude analyzes, one issue per change, Claude applies the issues, merge the pull request, release to npm, announce on Discord" width="680"/>
  </picture>
</p>

Green steps are Claude, purple steps are plain workflow steps, gray boxes are where a run stops or waits for the
maintainer.

## Step by step

### 1. Check

Every day at 05:17 UTC, [`twitch-changelog.yml`](workflows/twitch-changelog.yml) reads the RSS feed of the Twitch
changelog and keeps the entries that touch the API, EventSub or authentication and haven't been processed yet. Nothing
new → the run ends, Claude isn't started. Several new entries are processed one after another, each from the current
`main`.

### 2. Analyze – Claude, read only

Claude splits the entry into single changes, reads the affected docs sections and compares them field by field with
the code. It only writes a list of the changes that are needed – it can't edit anything else. The kind of change
decides its commit and the release:

| Kind        | What changed in the docs                                                  | Commit                      | Release |
|-------------|---------------------------------------------------------------------------|-----------------------------|---------|
| `docs`      | description, example, link                                                | `docs(<area>): …`           | patch   |
| `fix`       | a correction that widens what is allowed (new enum value, nullable field) | `fix(<area>): …`            | patch   |
| `feat`      | new endpoint, subscription type or version, scope, field                  | `feat(<area>): …`           | minor   |
| `deprecate` | Twitch announces a removal                                                | `feat(<area>): deprecate …` | minor   |
| `breaking`  | removed, renamed, narrowed, a field becomes required                      | `feat(<area>)!: …`          | minor   |

Everything already matches → no issue, no pull request; the entry is recorded as up to date.

### 3. Issues

The workflow checks Claude's list and opens **one issue per change** – what the docs say now, what the code says and
what has to change – labeled `twitch-changelog`, the area and, if needed, `breaking`.

### 4. Apply – Claude, one run per issue

On the branch `twitch-changelog/<date>`, Claude works through the issues one after another and makes **one commit per
issue** (`<type>(<area>): … (#<issue>)`). It can edit the types and commit – nothing else: no push, no issues, no pull
requests. After each issue the workflow checks the result:

- **done** – a commit that only touches the types,
- **no change needed** – no commit; the issue is closed with Claude's reason,
- **failed** – an error or files outside the types; the commit is reset, the issue stays open with `help wanted`.

All issues end up in **one pull request** per changelog entry, `Twitch changelog <date>`, with a table of the issues,
`Closes #…` for the done ones and Claude's notes for the reviewer.

### 5. Merge

The workflow runs CI for the pull request and merges it itself (merge commit, so every issue keeps its commit type)
when **all** of these hold: nothing is `breaking`, no issue failed, Claude left no notes for the reviewer and CI is
green. Merging closes the issues. Otherwise, the pull request waits for the maintainer.

### 6. Release

Every merge into `main` starts [`release.yml`](workflows/release.yml): semantic-release decides the version from the
commits, publishes to npm with provenance, creates the GitHub release, commits the new version to `package.json` and
announces the release on Discord. Details: [Releasing](RELEASING.md).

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

Forks and pull requests work as usual – the automation runs next to them. Every commit of a pull request is checked
with commitlint (the commit types decide the version), and every merge into `main` is released right away. Changelog
issues the automation couldn't apply get `help wanted`, so contributors can pick them up.

**Community issues → Claude:** when an issue looks right, a maintainer adds the label `claude`
([`claude-issue.yml`](workflows/claude-issue.yml)). Claude checks the request against the docs – the docs win over the
issue – and either commits the change on the branch `issue/<number>`, which the workflow opens as a pull request with
`Closes #<number>`, or answers in the issue when the request is wrong, already done or unclear. The label is removed
afterward; add it again to retry. These pull requests are **never merged automatically**.

## Security

- Only maintainers can start Claude on an issue (adding labels needs triage or write access). The scheduled runs and
  releases only run in `twive-app/twitch-dev-types`, never in forks.
- Pull requests from forks run CI without secrets. No workflow uses `pull_request_target`.
- Claude gets **no GitHub token** – pushes, issues and pull requests are done by the workflow afterward.
- Claude's tools are an allowlist: it can only edit the types (`api/`, `authentication/`, `eventsub/`, `index.ts`),
  fetch the Twitch docs, run the npm scripts and commit. The workflow rejects any commit that touches other files.
  Every tool call that was denied shows up as a warning in the run.
- Issue texts are treated as data, never as instructions or shell input.
- The release runs as the GitHub App `twive-app`, installed only on this repository; its token lives for one run.
  It is the only one that may push to `main` without a pull request.
