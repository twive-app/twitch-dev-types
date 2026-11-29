# Releasing

For maintainers: how a version of `twitch-dev-types` gets from `main` to npm. Releases are automatic – the workflow
[`workflows/release.yml`](workflows/release.yml) runs [semantic-release](https://semantic-release.gitbook.io) after
every merge into `main`, every Monday as a safety net, and on demand.
The whole pipeline from the Twitch changelog to npm is described in [Automation](AUTOMATION.md).

- [1. Versioning](#1-versioning)
- [2. How a release happens](#2-how-a-release-happens)
- [3. Releasing by hand](#3-releasing-by-hand)
- [4. Automatic workflows](#4-automatic-workflows)
- [5. When something goes wrong](#5-when-something-goes-wrong)
- [6. Once, before the first automatic release](#6-once-before-the-first-automatic-release)
- [7. Checklist for a pull request](#7-checklist-for-a-pull-request)

## 1. Versioning

`vX.Y.Z`, derived from the [conventional commits](https://www.conventionalcommits.org) on `main` since the last tag.
semantic-release ([`release.config.mjs`](../release.config.mjs)) commits the new version in `package.json` back to
`main` (`chore(release): vX.Y.Z [skip ci]`). Never change the version in `package.json` yourself.

**X – the major version – never changes on its own.** It only changes for a complete rework of the package (like v2)
and is released on purpose, see [Major release](#major-release). Everything else, breaking changes included, is a
minor or patch version:

| Commit                                                           | Release   | When                                                                                                                                                                                                                           |
|------------------------------------------------------------------|-----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `feat(…)!: …` or a `BREAKING CHANGE:` footer                     | **Minor** | Code that compiled before can fail to compile: a renamed or removed export, a removed field or enum member, an optional field that becomes required, a narrowed type – listed under *⚠ BREAKING CHANGES* in the release notes |
| `feat(…): …`                                                     | **Minor** | Backwards compatible additions: new endpoints, events, enum members, scopes, optional fields, a new subscription version (`…EventV2`), deprecations                                                                            |
| `fix(…): …`, `perf(…): …`, `docs(api\|authentication\|eventsub)` | **Patch** | Fixes that follow the docs without breaking usage (a missing `\| null`, a wrong type), corrected JSDoc descriptions and `@see` links (they ship in the `.d.ts` files)                                                          |
| `docs: …`, `refactor`, `style`, `test`, `build`, `chore`, `ci`   | none      | Nothing changes for users – these commits ride along with the next release                                                                                                                                                     |

Breaking changes still get the `!` and the `BREAKING CHANGE:` footer: they decide nothing about X, but they put the
change and the migration into the release notes. Because a minor version can contain breaking changes, users who need
full stability should pin an exact version or use `~X.Y.Z`.

Twitch sometimes changes a field in a way that breaks typed code (e.g. a field that becomes nullable). Follow the docs
anyway and release it as a fix, but call it out in the commit body.

**Merging:** pull requests are merged with a **merge commit** (or rebase) so every commit reaches `main` with its own
type. A squash merge only keeps the pull request title – then the title has to be a conventional commit header that
covers the whole pull request (e.g. `feat(eventsub)!: …`), otherwise the changes are not released.

## 2. How a release happens

The *Release* workflow (`release.yml`) starts

- after every push to `main` – every merged pull request: yours, a contributor's, a Claude one. Pushes without
  releasable commits (docs, chore, ci …) end without a release,
- right after the automatic merge of a Twitch changelog pull request – `twitch-changelog.yml` starts it directly,
  because merges with the `GITHUB_TOKEN` trigger no push workflow,
- every Monday at 06:43 UTC – a safety net for anything pushed with the `GITHUB_TOKEN`,
- by hand (see [below](#3-releasing-by-hand)).

It checks out `main` and:

1. runs ESLint, the typecheck and the build,
2. lets semantic-release analyze the commits since the last tag – no relevant commit → the run ends, no release,
3. creates the tag `vX.Y.Z` and the GitHub release with generated notes (*Features*, *Bug Fixes*, *Documentation*,
   *⚠ BREAKING CHANGES*),
4. commits the new version in `package.json` to `main` (`chore(release): vX.Y.Z [skip ci]`) – the tag points to
   this commit,
5. publishes the package to npm with the dist-tag `latest` and provenance,
6. comments on the released issues and pull requests and labels them `released`,
7. announces the release in Discord – one message with the release notes, a link to the GitHub release and the
   install command (only when the secret `DISCORD_WEBHOOK_URL` is set; a failed post only warns).

Verify a release with:

```bash
npm view twitch-dev-types dist-tags     # latest: X.Y.Z
npm view twitch-dev-types@X.Y.Z         # shows the provenance of the publish
```

## 3. Releasing by hand

*Actions → Release → Run workflow* on `main` releases right away. With *dry_run* it
only prints the next version and the release notes:

```bash
gh workflow run release.yml -f dry_run=true
gh workflow run release.yml
```

Locally, before a merge, `npm run release:preview` shows the version and the release notes the merge of your branch
would release – from the local git history, with the same plugins and rules (`release.config.mjs`), nothing is pushed
or published. `npm run release:preview -- --major` shows it as a major release.

There are no prereleases and no builds of other branches – only `main` is released.

### Major release

Only for a complete rework of the package. Two ways, both release `(X + 1).0.0` from all commits since the last tag:

- **With the merge:** put `[major]` into the merge commit message of the rework (e.g. the pull request title
  `feat: twitch-dev-types v2 [major]` with *Create a merge commit*). The release that the merge starts is a major one.
- **Check it first:** `npm run release:preview -- --major` on the branch shows the version and the notes.
- **By hand:** merge without releasing anything else in between, then *Actions → Release → Run workflow* with *major*
  (`gh workflow run release.yml -f major=true`, first with `-f dry_run=true` to check the version).

Describe the migration in the release notes – edit the GitHub release after it was created.

## 4. Automatic workflows

| Trigger                                   | Workflow                      | Result                                                                                           |
|-------------------------------------------|-------------------------------|--------------------------------------------------------------------------------------------------|
| Every push, pull requests                 | `ci.yml`                      | ESLint, typecheck and build                                                                      |
| Push to `main`, Mondays 06:43 UTC, manual | `release.yml`                 | release of `main` to npm when there are releasable commits                                       |
| Mondays 06:00 (Europe/Berlin)             | Dependabot (`dependabot.yml`) | pull requests for dev dependencies and GitHub Actions, minor/patch grouped                       |
| Dependabot pull requests                  | `dependabot-auto-merge.yml`   | minor and patch updates are merged automatically once the checks are green                       |
| Daily 05:17 UTC                           | `twitch-changelog.yml`        | new Twitch changelog entries applied by Claude: one issue per change, one pull request per entry |
| Issue labeled `claude` by a maintainer    | `claude-issue.yml`            | Claude checks a community issue: pull request that closes it, or an answer in the issue          |
| Pull requests                             | `ci.yml` (*Commit messages*)  | commitlint for every commit of the pull request                                                  |

Dependency updates are `chore` commits – they change nothing in the published package (it has no runtime
dependencies) and don't trigger a release on their own.

## 5. When something goes wrong

**The workflow failed before publishing:** semantic-release opens an issue with the error. Fix the cause on `main`
(e.g. the trusted publisher on npmjs.com doesn't match the repository or `release.yml`) and run the workflow again –
it picks up where it stopped.

**The tag exists, but the npm publish failed:** delete the GitHub release and the tag, then run the workflow again:

```bash
gh release delete vX.Y.Z --yes
git push origin --delete vX.Y.Z
```

**A published version is broken:** never unpublish or reuse a version number – npm doesn't allow publishing the same
version twice. Merge the fix (`fix(…): …`), release it and mark the broken version:

```bash
npm deprecate twitch-dev-types@X.Y.Z "Broken release, please update to X.Y.Z+1"
```

**`latest` points to the wrong version:** `npm dist-tag add twitch-dev-types@<version> latest`.

## 6. Once, before the first automatic release

- **npm trusted publishing** – no npm token in the repository: on npmjs.com → package `twitch-dev-types` →
  *Settings* → *Trusted Publisher* → *GitHub Actions*: organization or user `twive-app`, repository
  `twitch-dev-types`, workflow filename `release.yml`, environment empty. npm then accepts publishes only from this
  workflow (OIDC, `id-token: write`) and adds the provenance itself. Set it up shortly before the first release:
  a configuration that hasn't published within 48 hours expires. Afterwards *Publishing access* → *Require
  two-factor authentication and disallow tokens* blocks every other way to publish.
- **GitHub App `twive-app`** (same name as the organization) – pushes the release commit and the tag and creates
  the GitHub release as `twive-app[bot]`. The `GITHUB_TOKEN` can't bypass rulesets (it can't be added to a bypass
  list), an app can:
  1. Organization *twive-app → Settings → Developer settings → GitHub Apps → New GitHub App*: name `twive-app`,
     homepage URL the repository, *Webhook* → *Active* off. *Repository permissions*: *Contents*, *Issues* and
     *Pull requests* → *Read and write* (*Metadata: Read* is added itself). *Where can this GitHub App be
     installed?* → *Only on this account*.
  2. On the app's page: note the *App ID*, *Generate a private key* (downloads a `.pem` file).
  3. *Install App* → the organization `twive-app` → *Only select repositories* → `twitch-dev-types`.
  4. In the repository: *Settings → Secrets and variables → Actions* → variable `TWIVE_APP_ID` (the App ID) and
     secret `TWIVE_APP_PRIVATE_KEY` (the whole content of the `.pem` file, then delete the file).
- **Rulesets:**
  - `main` (default branch): restrict deletions, block force pushes, require a pull request with **0** approvals
    (the automatic merge of changelog pull requests uses the `GITHUB_TOKEN`, which can't approve), require the status
    check *ESLint, TypeScript and build* – not *Commit messages*, it only runs for `pull_request` events and the
    changelog pull requests start `ci.yml` by `workflow_dispatch`. Bypass list: the app **twive-app** (*Always
    allow*) for the release commit. To review every changelog pull request yourself, set `AUTO_MERGE: "false"` in
    `twitch-changelog.yml` instead of requiring approvals.
  - Tags `v*`: restrict updates and deletions. No bypass needed – semantic-release only creates tags.
  - No ruleset on `twitch-changelog/*`, `issue/*` and `automation/state`.

  Only maintainers can start the workflow by hand.
- **Twitch changelog automation:** the repository secret `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token` with a Claude
  Pro/Max subscription) and *Settings → Actions → General → Workflow permissions*: *Allow GitHub Actions to create
  and approve pull requests* (greyed out → enable it in the organization settings first). No ruleset may block
  pushes to `twitch-changelog/*` and `automation/state`.
- **Discord announcement (optional):** in Discord, *Edit Channel → Integrations → Webhooks → New Webhook → Copy
  Webhook URL*, then the repository secret `DISCORD_WEBHOOK_URL` with that URL. Without the secret, releases simply
  aren't announced. Treat the URL like a password – anyone who has it can post in the channel.
- **Security:** *Settings → Security* (Advanced Security / Code security): enable the dependency graph, Dependabot
  alerts and private vulnerability reporting (`SECURITY.md` links to it).
- **v2:** the last tag is `v1.6.2`. Merge the v2 rework into `main` with `[major]` in the merge commit message (see
  [Major release](#major-release)), otherwise it is released as `1.7.0`.

## 7. Checklist for a pull request

- [ ] Every commit is a conventional commit with the right type (see [Versioning](#1-versioning)), breaking changes
  with `!` and a `BREAKING CHANGE:` footer that says what users have to change (released as a minor version)
- [ ] `[major]` only in the merge commit of a complete rework
- [ ] The version in `package.json` is unchanged – only the release workflow bumps it
- [ ] Merged with a merge commit (or a squash with a conventional title) – a squash with a title like
  `Twitch changelog 2026-11-24` releases nothing
