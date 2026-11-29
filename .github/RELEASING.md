# Releasing

For maintainers: how a version of `twitch-dev-types` gets from `main` to npm, how to set up and operate the
automation, and what to do when something goes wrong. How the pipeline works is described in
[Automation](AUTOMATION.md).

- [1. Versioning](#1-versioning)
- [2. How a release happens](#2-how-a-release-happens)
- [3. Releasing by hand](#3-releasing-by-hand)
- [4. Operating the automation](#4-operating-the-automation)
- [5. When something goes wrong](#5-when-something-goes-wrong)
- [6. Setup](#6-setup)
- [7. Checklist for a pull request](#7-checklist-for-a-pull-request)

## 1. Versioning

`vX.Y.Z`, derived from the [conventional commits](https://www.conventionalcommits.org) on `main` since the last tag
([`release.config.mjs`](../release.config.mjs)). Never change the version in `package.json` yourself – the release
commits it.

**X – the major version – never changes on its own.** It only changes for a complete rework of the package (like v2),
see [Major release](#major-release). Everything else, breaking changes included, is a minor or patch version:

| Commit                                                           | Release   | When                                                                                                                                            |
|------------------------------------------------------------------|-----------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| `feat(…)!: …` or a `BREAKING CHANGE:` footer                     | **Minor** | code that compiled before can fail: a renamed or removed export, field or enum member, an optional field that becomes required, a narrowed type |
| `feat(…): …`                                                     | **Minor** | backwards compatible additions: endpoints, events, enum members, scopes, optional fields, a new subscription version, deprecations              |
| `fix(…): …`, `perf(…): …`, `docs(api\|authentication\|eventsub)` | **Patch** | fixes that follow the docs without breaking usage, corrected JSDoc descriptions and `@see` links (they ship in the `.d.ts` files)               |
| `docs: …`, `refactor`, `style`, `test`, `build`, `chore`, `ci`   | none      | nothing changes for users – these commits ride along with the next release                                                                      |

Breaking changes still get the `!` and the `BREAKING CHANGE:` footer – it puts the change and the migration into the
release notes. Users who need full stability should pin an exact version or use `~X.Y.Z`.

Pull requests are merged with a **merge commit**, so every commit reaches `main` with its own type. A squash only keeps
the pull request title – then the title has to be a conventional commit header, otherwise nothing is released.

## 2. How a release happens

[`release.yml`](workflows/release.yml) runs after every push to `main`, right after an automatic merge of a changelog
pull request, every Monday at 06:43 UTC as a safety net, and by hand. It runs ESLint, the typecheck and the build,
then semantic-release:

1. decides the version from the commits since the last tag – nothing releasable → no release,
2. commits the new version in `package.json` to `main` (`chore(release): vX.Y.Z [skip ci]`) and tags it `vX.Y.Z`,
3. publishes to npm (`latest`, with provenance) and creates the GitHub release with generated notes,
4. comments on the released issues and pull requests and labels them `released`,
5. announces the release on Discord (optional).

Dependency updates are `chore` commits and never release on their own; Dependabot's minor and patch updates are merged
automatically once CI is green. Verify a release with:

```bash
npm view twitch-dev-types dist-tags     # latest: X.Y.Z
npm view twitch-dev-types@X.Y.Z         # shows the provenance of the publish
```

## 3. Releasing by hand

```bash
npm run release:preview               # locally: the version and notes the merge of your branch would release
gh workflow run release.yml -f dry_run=true   # on main: only print the next version and the notes
gh workflow run release.yml           # release main now
```

`release:preview` works offline with the same rules as the workflow; nothing is pushed or published. Only `main` is
released – there are no prereleases.

### Major release

Only for a complete rework of the package. Put **`[major]`** into the merge commit message of the rework – e.g. the
pull request title `feat: twitch-dev-types v2 [major]` with *Create a merge commit* – and the release of that merge is
`(X + 1).0.0`. Check it first with `npm run release:preview -- --major`. Alternatively merge without `[major]` and
before anything else is released, run `gh workflow run release.yml -f major=true`.

Add the migration guide to the GitHub release afterward.

## 4. Operating the automation

The settings are at the top of [`twitch-changelog.yml`](workflows/twitch-changelog.yml): `CHANGELOG_SINCE` (older
entries are ignored) and `AUTO_MERGE` (`"false"` leaves every changelog pull request to you).

- **Try it:** *Actions → Twitch Changelog → Run workflow* with `dry_run` only lists the new entries, with `since` it
  checks from another date.
- **Process an entry again:** remove its date from `twitch-changelog.json` on the branch `automation/state`.
- **Pause it:** *Actions → Twitch Changelog → ⋯ → Disable workflow*.
- **Apply an entry locally:** `/twitch-changelog-sync 2026-11-24` in Claude Code – same skill, but you commit.

Every run lists the entries, issues and the pull request in its summary.

## 5. When something goes wrong

**The workflow failed before publishing:** semantic-release opens an issue with the error. Fix the cause and run the
workflow again (*Re-run jobs* keeps a `[major]` of the merge) – it picks up where it stopped.

**The tag exists, but the npm publish failed:** delete the GitHub release and the tag, then run the workflow again:

```bash
gh release delete vX.Y.Z --yes
git push origin --delete vX.Y.Z
```

**A published version is broken:** never unpublish or reuse a version. Release a fix and mark the broken version:
`npm deprecate twitch-dev-types@X.Y.Z "Broken release, please update to X.Y.Z+1"`.

**`latest` points to the wrong version:** `npm dist-tag add twitch-dev-types@<version> latest`.

**`CLAUDE_CODE_OAUTH_TOKEN` expired** (after a year): the Claude steps fail – create a new token with
`claude setup-token` and replace the secret.

## 6. Setup

Once per repository. The automation only runs once the workflows are on `main`.

**npm** – package `twitch-dev-types` → *Settings*:

- *Trusted Publisher → GitHub Actions*: `twive-app` / `twitch-dev-types` / `release.yml`, environment empty, *Allow
  npm publish*. A publisher that isn't used within 48 hours expires – set it up shortly before the first release.
- *Publishing access*: *Require two-factor authentication and disallow tokens*.

**GitHub App `twive-app`** – the release commit has to bypass the ruleset of `main`, which only an app can:

1. *Organization settings → Developer settings → GitHub Apps → New GitHub App*: webhook off; repository permissions
   *Contents*, *Issues* and *Pull requests* → *Read and write*; installable *Only on this account*.
2. Note the *App ID* and generate a private key.
3. *Install App* → `twive-app` → only `twitch-dev-types`.

**Secrets and variables** – *Settings → Secrets and variables → Actions*:

| Name                      | Kind     | Needed for                                                          |
|---------------------------|----------|---------------------------------------------------------------------|
| `TWIVE_APP_ID`            | variable | the release (App ID of `twive-app`)                                 |
| `TWIVE_APP_PRIVATE_KEY`   | secret   | the release (the whole `.pem` file)                                 |
| `CLAUDE_CODE_OAUTH_TOKEN` | secret   | the changelog automation and `claude` issues (`claude setup-token`) |
| `DISCORD_WEBHOOK_URL`     | secret   | optional: the Discord announcement                                  |
| `DISCORD_PING_ROLE_ID`    | secret   | optional: the role pinged with the announcement                     |

If the Discord role isn't notified, make it mentionable (*Server Settings → Roles → Allow anyone to @mention this
role*).

**Repository settings**

- *General*: allow merge commits and squash merging (Dependabot), allow auto-merge, delete head branches.
- *Actions → General*: *Allow GitHub Actions to create and approve pull requests* – if it's greyed out, enable it in
  the organization settings first.
- *Rules → Rulesets*:
  - `main`: restrict deletions, block force pushes, require a pull request with **0** approvals (the automatic merge
    can't approve), require the check *ESLint, TypeScript and build* (not *Commit messages* – it doesn't run for the
    changelog pull requests); bypass: the app `twive-app`.
  - Tags `v*`: restrict updates and deletions, no bypass.
  - No ruleset on `twitch-changelog/*`, `issue/*` and `automation/state`.
- *Advanced Security*: dependency graph, Dependabot alerts, private vulnerability reporting, secret scanning.

## 7. Checklist for a pull request

- [ ] Every commit is a conventional commit with the right type (see [Versioning](#1-versioning)), breaking changes
  with `!` and a `BREAKING CHANGE:` footer that says what users have to change
- [ ] `[major]` only in the merge commit of a complete rework
- [ ] The version in `package.json` is unchanged
- [ ] Merged with a merge commit (or a squash with a conventional title)
