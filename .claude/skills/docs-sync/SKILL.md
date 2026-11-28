---
name: docs-sync
description: Compare a whole area (Helix API, EventSub, Authentication) or a category field by field with the Twitch Dev Docs, report the differences and fix them – fields, types, required/optional, nullability, enum values, endpoints/methods, subscription types, scopes, descriptions and links. Use for "check the docs for errors" or "sync with the docs" – for a single changelog entry use `twitch-changelog-sync`.
---

# Docs sync

Goal: the code matches the docs exactly, except for the intentional deviations below.

## 1. Get the docs data

Fetch the `.md` pages (skill `twitch-docs`). For a whole area parse them in the browser into a compact JSON per
endpoint / subscription type – field = `{path, type, required, nullable, deprecated, values, description}` – and bring
it into the workspace (browser download for large data, otherwise copy the compact form).
Field lines look like ``- `data.id` — String, **Required**, Nullable. Description``; sections are
`## Title {#anchor}` with `### Query Parameters` / `### Request Body` / `### Response Body` (API) or
`### Subscription Request Body` (`condition.*`) / `### Event Payload` (`event.*`, batched: `events.*`) (EventSub).

## 2. Dump the code

TypeScript compiler API (`ts.createProgram` on `index.ts`, `checker.getPropertiesOfType`): flatten every
request/response/event/condition type into dotted paths with `{kinds, array, nullable, optional, enum values}` –
follow `RESTResponseBody<T>` into `data`, arrays into their element type, unions of objects (merge, a field missing in
one member is optional), maps (`{[key: string]: X}` → children of X). Map docs sections to code types via the `@see`
anchors (`…QueryParams` / `…RequestBody` / `…ResponseBody`, `…Event` / `…Condition`, `APIEndpoint` members).

## 3. Compare and report

Per section: missing in code, extra in code (only on levels the docs describe in detail), type, array vs object,
nullable (explicit `Nullable` → must be `| null`; `| null` needs `Nullable` or "null" in the description), required
(params, request bodies, conditions), enum values (ignore placeholders like "(any hex code)"), endpoint URL/method,
subscription types/versions, scopes, exported from the `index.ts` chain, `@see` anchors exist (`id="…"` in the HTML).

## 4. Fix

- Structure first (fields, nullability, enums, new types, renames), then descriptions: summary = first docs
  sentence, further sentences in `@remarks` (one per line), keep `@deprecated`, `@version`, `@httpMethod`, replace
  `@see`.
- Shared base types (`EventBroadcaster`, `RESTPaginationQueryParams`, condition bases) get generic descriptions.
- After moving files fix imports and check path casing (macOS) – see CLAUDE.md git workflow.
- Re-run the comparison until only intentional deviations remain. Docs errors → tell the maintainer.

## Intentional deviations (keep)

- Paginated query params always extend `RESTPaginationQueryParams` (first, after, before) – Twitch supports them even
  where the docs don't list them.
- Repeatable query params stay a single value/`string` (e.g. extension configuration `segment`).
- `UpdateUserChatColor` `color`: `APIUserChatColor | string` (named colors or hex). PubSub `target`:
  `whisper-<user-id>` is the template literal type `APIExtensionPubSubWhisperTarget`.
- Shared enums/types are a superset of single docs sections: extension `state` (docs show values with spaces – keep
  the API values, verify against a real response), guest star invite status, poll status (`MODERATED`), conduit shard
  status, EventSub subscription status, `EventSubWebSocketTransport.disconnected_at`, schedule segment `end_time`,
  extension Bits product `cost`, `APIUserActiveExtension.x/y`.
- EventSub: Channel Points / Custom Power-up conditions `reward_id` optional (docs: nullable); chat notification
  fragments `cheermote: null`; Hype Train `top_contributions.type` keeps `other`;
  `ChannelPredictionOutcomeTopPredictor.channel_points_won` stays `number | null`; Goal events share
  `ChannelGoalsCondition`.
- Authentication: one `OAuth2AuthorizeQueryParams` for all flows (PKCE fields optional); refresh `client_secret`
  optional (Public client type); device code token request has no `location` (cURL option in the docs);
  `AccessTokenScopes.OpenID` comes from the OIDC page; validate `login`/`user_id` are `string | null`.

## Report back (German)

What was wrong and fixed (grouped), what was deliberately kept, open questions – then commit commands.
