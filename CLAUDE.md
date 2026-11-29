# twitch-dev-types

Type-only npm package (`twitch-dev-types`, MIT, GitHub org `twive-app`) with TypeScript typings for the
**Twitch Helix API**, **EventSub** and **Authentication (OAuth2/OIDC)**. Written by hand from the official
Twitch Dev Docs – no runtime code, no runtime dependencies: only interfaces, type aliases and string enums.

Answer in the language the user writes in (the maintainer writes German). Code, JSDoc, commit messages and repo docs
are always **English**. This file is used by the maintainer, by contributors working with Claude Code and by the
automation (`.github/AUTOMATION.md`).

## Source of truth

The Twitch Dev Docs are the only source of truth – never type fields from memory or other libraries.
How to read them (markdown variants, anchors, bulk fetching): skill `twitch-docs`.
Comparing a whole area with the code: skill `docs-sync`. Applying one Twitch changelog entry: skill
`twitch-changelog-sync`.

## Commands

```bash
npm install            # lockfile is gitignored (no runtime deps)
npm run typecheck      # tsc --noEmit – must pass with 0 errors
npm run lint:check     # eslint – must pass
npm run lint:fix
npm run build          # tsc → .js/.d.ts next to the sources (gitignored, only published)
npm run lint:commits   # commitlint origin/main..HEAD
```

Run `typecheck` and `lint:check` after every change. Never commit build output.

## Layout

```
index.ts                     re-exports api, authentication, eventsub (package exports: . ./api ./authentication ./eventsub)
api/                         Helix: one entry per docs category – folder api/<category>/ (several resources, one file
                             per resource) or flat api/<category>.ts (single resource)
api/common.ts                RESTResponseBody<T>, RESTPaginatedResponseBody<T>, RESTPaginationQueryParams,
                             RESTErrorResponseBody, shared API… objects, APIEndpoint enum
authentication/              authorize, token, deviceCode, refreshToken, revokeToken, validateToken, oidc, scopes,
                             common (OAuth2Endpoint, OAuth2GrantType, token base types)
eventsub/                    common.ts (EventSubEventPayload union, transports), conditions.ts (all conditions),
                             subscription.ts (EventSubSubscriptionType, condition union, subscription object),
                             webhook.ts, websocket.ts
eventsub/events/             one folder per docs category (conduit.ts, drop.ts, extension.ts are flat files),
                             one file per subscription type incl. its V2 payload, common.ts = EventBroadcaster/User/Moderator
.github/CODEBASE.md          public structure & naming guide (keep in sync when conventions change)
.github/AUTOMATION.md        public description of the changelog → npm pipeline with diagram (keep in sync)
.github/RELEASING.md         maintainers: versioning, releases, setup (secrets, app, rulesets), operation
.github/labels.yml           all labels (GitHub standard names + area/automation labels), synced by labels.yml
.assets/automation-pipeline*.svg  the diagram of AUTOMATION.md (light + dark; text in Neulis Neue as outlines – a
                             text change needs the font, edit both files)
scripts/                     tooling for the workflows and release:preview (plain Node.js) – not part of the package
.claude/skills/              the skills below – committed, the automation uses them too
```

Every folder has an `index.ts` re-exporting all files alphabetically (`export * from "./x";`).
Shared shapes: within a folder → `<folder>/common.ts`, across folders → the area's `common.ts`.

## Naming

| Kind                                                                  | Pattern                                                                                                          | Example                            |
|-----------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------|------------------------------------|
| Helix data object (`data[]`), nested object                           | `API<Thing>`, `API<Thing><Part>`                                                                                 | `APICheermote`, `APICheermoteTier` |
| Helix enum                                                            | `API<Thing><Field>`                                                                                              | `APICheermotesType`                |
| Query params (single param: `…QueryParam`)                            | `REST<Method><Thing>QueryParams`                                                                                 | `RESTGetCheermotesQueryParams`     |
| Request / response body                                               | `REST<Method><Thing>RequestBody` / `…ResponseBody`                                                               | `RESTPostCommercialRequestBody`    |
| Requests to `id.twitch.tv/oauth2`                                     | same `REST…` names                                                                                               | `RESTPostRefreshTokenRequestBody`  |
| Auth data that is no HTTP body (query/redirect params, claims, enums) | `OAuth2…`                                                                                                        | `OAuth2AuthorizeQueryParams`       |
| EventSub payload / condition                                          | `<EventName>Event` (`…EventV2`) / `<EventName>Condition`                                                         | `ChannelBanEvent`                  |
| EventSub infrastructure                                               | `EventSub…`                                                                                                      | `EventSubWebSocketMessage`         |
| Condition bases, event field triples                                  | `BroadcasterCondition`, `ModeratorCondition`, `UserCondition`; `EventBroadcaster`, `EventUser`, `EventModerator` |                                    |

`<Method>` = Get/Post/Put/Patch/Delete. Spelling: `WebSocket` (never `Websocket`), acronyms upper case (`VIP`, `PKCE`, `OIDC`).

## Type rules

- Field names exactly as in the API (snake_case), in the order of the docs tables.
- Optional (`?`): request data (query params, request bodies, conditions) unless the docs mark it required; response
  data and data objects only when the docs say the field can be missing; event payloads never.
  `exactOptionalPropertyTypes` is on, never add `| undefined`. `| null` only when the docs mark the field Nullable /
  say "is null" – missing and null are different things.
- Objects are named `interface`s (eslint enforces), never inline object types (except `pagination`); unions, maps (index signatures) and
  literal types are `type`s. Fixed string values → `enum` (PascalCase members, value = API string).
- Details per area, with examples: skills `api-types`, `eventsub-types`, `authentication-types`.
- No duplicated shapes: reuse or extend; a variant with fewer fields uses `Omit<Full, "a"|"b">` instead of a second
  interface. Endpoint-specific `REST…` types stay one per endpoint.
- Responses extend `RESTResponseBody<T>` / `RESTPaginatedResponseBody<T>`; paginated params extend
  `RESTPaginationQueryParams` (first/after/before always – Twitch supports them even where the docs list only some).
  Repeatable query params stay `string`.

## JSDoc style

```ts
/**
 * Summary sentence from the docs.
 *
 * @remarks Every further sentence on its own line.
 * Second remark sentence.
 * @see https://dev.twitch.tv/docs/api/reference/<category>#<anchor>
 */
```

Every exported type and every field/enum member has a description. `@see` points to the exact docs anchor
(`/docs/api/reference/<category>#…`, `/docs/eventsub/reference/<category>#…`, `/docs/authentication/<page>#…`).
Other tags: `@deprecated`, `@httpMethod` (APIEndpoint/OAuth2Endpoint), `@version` (EventSubSubscriptionType).
Max 120 chars per line.

## Style

4 spaces, double quotes, `{a, b}` without spaces, trailing commas in multiline lists, `import type`, camelCase file
names, no default exports, no runtime code (enums only).

## Git workflow

These rules are for interactive sessions (the maintainer or a contributor). In an automated run (GitHub Actions)
follow the prompt and the skill instead – there nobody is there to commit.

- **The user commits and pushes himself** unless he explicitly asks you to. Never run `git commit`, `git push` or
  anything that stages files on your own, and never push to `main`.
- Before giving commit commands, check `git status` / `git log` – only list what is not committed yet.
- End every answer that changed files with the matching `git add …` / `git commit -m "…"` commands, one commit per
  logical change. Keep messages short (header + optional short `BREAKING CHANGE:` footer).
- Conventional commits (`@commitlint/config-angular`, header ≤ 120 chars). Types: feat, fix, refactor, perf, style,
  test, docs, build, chore, ci, revert. Scopes lowercase (`api`, `eventsub`, `authentication`); commitlint only warns.
- Husky: pre-commit runs lint-staged (eslint --fix on `*.ts`), commit-msg runs commitlint.
- macOS is case-insensitive: when a path only changes case, the commit needs `git rm -r -q --cached <old path>`
  before `git add <new path>`, otherwise git keeps the old casing (breaks the build on Linux).
- `CLAUDE.md` and `.claude/skills/` are committed (the automation reads them) – keep them in sync with the code
  conventions. Only `.claude/settings.local.json` stays local.

## Releases & CI

`release.yml` releases `main` with semantic-release after every push to `main` (any merged pull request), after
the automatic merge of a changelog pull request (started by `twitch-changelog.yml`), every Monday 06:43 UTC and on demand
(`dry_run`): the version
comes from the commits since the last tag (`fix`, `perf` and `docs(api|authentication|eventsub)` → patch, `feat` →
minor, `!`/`BREAKING CHANGE:` → also minor (listed in the notes); `docs:` without scope, `refactor`, `chore`, `ci` … → no release), then tag
`vX.Y.Z`, GitHub release with generated notes (as the GitHub App `twive-app` – the only bypass of the `main`
ruleset; `TWIVE_APP_ID`/`TWIVE_APP_PRIVATE_KEY`), npm `latest` via trusted publishing (OIDC, no `NPM_TOKEN`,
provenance automatic) and the release commit
`chore(release): vX.Y.Z [skip ci]` on `main` (`@semantic-release/git`, only `package.json`); a new release is
announced on Discord (message built by `scripts/discord-release.mjs`). No CHANGELOG.md. Never
bump the version by hand. Config: `release.config.mjs`; `npm run release:preview [-- --major]` shows the next
version and notes offline. Keep `conventional-changelog-conventionalcommits` on v9 (v10 breaks the notes generator).
The major version (X) never changes automatically – only for a complete rework, via `[major]` in the merge commit or the `major` input of `release.yml`.
Commit types therefore matter: pick them by what changes for users of the types. Pull requests are merged with a
merge commit (a squash keeps only the PR title). `ci.yml` runs lint, typecheck and build on every push/PR and
commitlint on every pull request commit (Dependabot excluded).
Dependabot updates dev dependencies and actions weekly; minor/patch are auto-merged.

## Automation (Twitch changelog)

Public description with diagram: `.github/AUTOMATION.md` – update it together with the workflows.

`twitch-changelog.yml` (daily 05:17 UTC, manual with `since`/`dry_run`), Claude Code CLI with the subscription
token `CLAUDE_CODE_OAUTH_TOKEN` (no API key) and a fixed tool allowlist per step:

1. **check** – `scripts/twitch-changelog.mjs check` reads the RSS feed and keeps entries on or after
   `CHANGELOG_SINCE` that touch `api`/`eventsub`/`authentication` and are not yet in `twitch-changelog.json` on the
   branch `automation/state`. Per new entry, one after another:
2. **analyze** – `/twitch-changelog-sync analyze .twitch-changelog/entry.md`: Claude only writes `changes.json`
   (one object per needed change). `[]` → nothing is created, the entry is recorded as `up-to-date`.
3. **issues** – one issue per change (`<area>: <title>`, labels `twitch-changelog`, area, `breaking`).
4. **apply** – branch `twitch-changelog/<date>`; per issue `/twitch-changelog-sync apply .twitch-changelog/issue.md`
   → one commit `<type>(<area>): … (#<issue>)`. After every issue the branch is pushed and the draft pull request
   `Twitch changelog <date>` (table of all issues, `Closes #…` for the done ones, *Needs review* from
   `.twitch-changelog/notes/`) is updated. No change needed → the issue is closed with the reason; a failed issue is
   reset and stays open.
5. **finish** – typecheck/lint/build, `ci.yml` via `workflow_dispatch` (pull requests opened with the `GITHUB_TOKEN`
   trigger no workflows), pull request ready for review when no issue failed. Once issues exist the entry is always
   recorded (`changed`/`incomplete`), so a re-run never opens them twice; a failed analysis is retried the next day.
6. **merge** (`AUTO_MERGE: "true"`) – no breaking issue, no failed issue, no notes on a done issue and a green
   `ci.yml` run → the workflow merges the pull request itself (merge commit, branch deleted) and starts `release.yml`
   via `workflow_dispatch` (its merge triggers no push workflow). Otherwise, the pull request waits for the maintainer.
7. **release** – `release.yml` publishes to npm after every merge into `main` (and directly after the automatic
   merge) and announces the release on Discord. Breaking changes and anything Claude flagged are the only things that need a human.
8. **help wanted** – a failed issue gets the label `help wanted` and a comment, so contributors can pick it up.

`claude-issue.yml`: a maintainer labels a community issue `claude` → `/twitch-changelog-sync issue
.twitch-changelog/issue.md` on the branch `issue/<number>` → pull request `Closes #<number>` (never auto-merged) or an
answer in the issue (`comment.md`); the label is removed afterward.

Hardening in both workflows: checkout with `persist-credentials: false`, Claude runs without `GH_TOKEN`, edits only in
the typings (`Edit(/api/**)` …), no `git mv`, pushes with the token in the URL by the workflow, issue texts only via
files. `.github/pull_request_template.md` is the contributor checklist.

Test the script locally against a downloaded feed:
`node scripts/twitch-changelog.mjs check --since 2026-11-24 --state /tmp/state.json --feed ~/Downloads/twitch-change-log.xml`.

## Open points

- `APIUserChatColorInfo` still has the `Info` suffix.
- Extension `state` values: docs show "Assets Uploaded", "In Review" … (with spaces), code keeps `AssetsUploaded`,
  `InReview`, `InTest` – verify against a real response.
