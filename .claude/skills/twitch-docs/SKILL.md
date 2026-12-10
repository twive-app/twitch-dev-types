---
name: twitch-docs
description: How to read the Twitch Dev Docs (the only source of truth for this package) – markdown variants, URL layout, anchors, field notation, changelog and how to get large pages into the workspace. Use before writing or checking any type.
---

# Reading the Twitch Dev Docs

Never type fields from memory or from other libraries – always read the docs page.

## Markdown variants

Every page has a markdown version: append `.md` (no trailing slash), e.g.
`https://dev.twitch.tv/docs/api/reference/bits.md`, `https://dev.twitch.tv/docs/eventsub/reference/channel.md`,
`https://dev.twitch.tv/docs/authentication/getting-tokens-oauth.md`, `https://dev.twitch.tv/docs/change-log.md`.
Headings carry explicit anchors (`## Get Cheermotes {#get-cheermotes}`) – take anchors from there, they are not
always derivable from the title (e.g. "Shoutout Received" → `#channel-shoutout-receive`).

## Getting the content

- **Default** (GitHub Actions, Claude Code on your machine): download the `.md` page into the working folder and read
  it with Read/Grep:
  `curl -fsSL https://dev.twitch.tv/docs/eventsub/reference/automod.md -o .twitch-changelog/docs/automod.md`
  In GitHub Actions only this exact form is allowed – **one `curl -fsSL https://dev.twitch.tv/…` per command, no
  pipes (`|`), no `&&`, no `>`, no other flags**. Anything else is denied and the run goes on without the docs.
- `WebFetch` (allowed for `dev.twitch.tv`) only returns summaries – a fallback when `curl` fails, never enough for
  field-by-field work. If you couldn't read a docs page at all, say so in the notes for the reviewer.
- **When the shell can't reach `dev.twitch.tv`** (sandbox or proxy, e.g. a 403): use a browser tool if one is
  available – open any `dev.twitch.tv` page and run `await (await fetch("/docs/….md")).text()` in it (same origin).
  For large amounts (whole areas, ~1 MB) parse in the browser and download the result as a file (ask the user
  first) instead of copying hundreds of KB through the conversation.

## URL layout

| Area                                | Page                                                                                                                                         | `@see` in code                                                           |
|-------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| Helix API                           | `/docs/api/reference/<category>`                                                                                                             | `https://dev.twitch.tv/docs/api/reference/<category>#<endpoint-anchor>`  |
| EventSub types                      | `/docs/eventsub/reference/<category>`                                                                                                        | `https://dev.twitch.tv/docs/eventsub/reference/<category>#<type-anchor>` |
| EventSub WebSocket                  | `/docs/eventsub/websocket-reference`                                                                                                         | `…/websocket-reference#<message-anchor>`                                 |
| Webhooks / conduits / subscriptions | `/docs/eventsub/handling-webhook-events`, `handling-conduit-events`, `manage-subscriptions`                                                  | page + anchor                                                            |
| Authentication                      | `/docs/authentication` + `/getting-tokens-oauth`, `/getting-tokens-oidc`, `/validate-tokens`, `/refresh-tokens`, `/revoke-tokens`, `/scopes` | page + anchor                                                            |
| Changelog                           | `/docs/change-log`                                                                                                                           | –                                                                        |

API categories: ads, analytics, bits, ccls, channel-points, channels, charity, chat, clips, conduits, entitlements,
eventsub, extensions, games, goals, guest-star, hype-train, moderation, polls, predictions, raids, schedule, search,
streams, subscriptions, teams, users, videos, whispers.
EventSub categories: automod, channel, channel-moderation, channel-points, charity, chat, conduit, drop, extension,
goal, guest-star, hype-train, poll, prediction, stream, user. Index pages (`/docs/api/reference`,
`/docs/eventsub/reference`) list all entries with a one-line summary.

## Field notation

- API pages: tables per section (Query Parameters / Request Body / Response Body) with Required column; nested fields
  as `data.tiers.min_bits`.
- EventSub pages: per type `### Subscription` (type, version, transports), `### Authorization`,
  `### Subscription Request Body` (`condition.*` lines), `### Event Payload` (`event.*` lines) and examples. Field lines
  look like ``- `event.x` — String, Nullable. Description`` followed by indented "Possible values:" lists.
- `**Required**` → required field, otherwise `?`. `Nullable` / "Is **null** if…" → `| null`.
- Types: String → `string`, Integer/Int64/Float/Number → `number`, Boolean → `boolean`, `Object[]` → interface array,
  `String[]` → `string[]`. "Possible values" → enum.
- The example JSON is a cross-check (nullability, objects vs arrays). When text and example disagree, follow the field
  list and tell the maintainer.

## Changelog

- Page: `/docs/change-log` (`.md` variant), RSS feed: `https://dev.twitch.tv/docs/rss/change-log.xml` – one `<item>`
  per day (`<title>Changelog YYYY-MM-DD</title>`, HTML in `<description>`). Entries have no categories; the links
  (`/docs/api/`, `/docs/eventsub/`, `/docs/authentication/`) show the area.
- `.github/workflows/twitch-changelog.yml` checks the feed daily and applies new relevant entries with the skill
  `twitch-changelog-sync` (see CLAUDE.md, Automation).
