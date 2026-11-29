# Codebase Structure

This document outlines the structure of the project's codebase: the organization of directories and files, the naming
rules and the conventions every contribution has to follow. Formatting is checked by ESLint (`npm run lint:check`), the
workflow is described in the
[Contributing Guide](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CONTRIBUTING.md).

**NOTE**: This document is intended for contributors and maintainers of the project to ensure consistency and clarity
in the codebase. When you change the structure or one of the rules below, update it in the same pull request.

`twitch-dev-types` contains **only typings** – interfaces, type aliases and string enums. There is no runtime logic,
no runtime dependency and nothing that talks to Twitch. The [Twitch Dev Docs](https://dev.twitch.tv/docs/) are the only
source of truth: every type follows the docs page it belongs to.

## Directory and Files

```
index.ts                  entry point: re-exports api, authentication and eventsub
api/                      Twitch API (Helix) – one entry per category of the API reference
├── common.ts             RESTResponseBody, RESTPaginatedResponseBody, RESTPaginationQueryParams, RESTErrorResponseBody,
│                         shared API… objects and the APIEndpoint enum
├── <category>.ts         a category with a single resource, e.g. raids.ts, polls.ts
└── <category>/           a category with several resources: one file per resource, e.g. channelPoints/customReward.ts
authentication/           OAuth2 / OIDC – one file per step: authorize, token, deviceCode, refreshToken, revokeToken,
                          validateToken, oidc, scopes; common.ts (OAuth2Endpoint, OAuth2GrantType, token base types)
eventsub/                 EventSub
├── common.ts             EventSubEventPayload union, transport methods, conduit transport
├── conditions.ts         the conditions of all subscription types
├── subscription.ts       EventSubSubscriptionType, condition union, the subscription object and its status
├── webhook.ts            webhook headers, message types and request bodies
├── websocket.ts          WebSocket messages, session, metadata and payloads
└── events/               one folder per category of the EventSub reference, one file per subscription type
                          (conduit.ts, drop.ts and extension.ts are single files); common.ts = EventBroadcaster,
                          EventUser, EventModerator
```

The package exports `.`, `./api`, `./authentication` and `./eventsub` – every type is available from the root.

- Folder and file names are **camelCase** of the docs slug: `channel-points` → `channelPoints`, `guest-star` →
  `guestStar`; an EventSub type without dots: `channel.chat.message_delete` → `channelChatMessageDelete.ts`.
- A category with several resources is a folder, a category with a single resource is a single file – never a folder
  with one file. In a folder, a file is named after the noun its endpoints share (Get/Create/Update/Delete Custom
  Reward → `customReward.ts`).
- Every folder has an `index.ts` that re-exports every file in alphabetical order (`export * from "./customReward";`).
- A shape that several files of a folder share goes into the folder's `common.ts`, a shape shared across folders into
  the `common.ts` of the area (`api/common.ts`, `eventsub/events/common.ts`).
- A version 2 of an EventSub type lives in the same file as version 1 (`ChannelModerateEventV2` in
  `channelModeration/channelModerate.ts`).

### Where does new code go?

| I want to add …                    | Here                                                                                                                                                                                                 |
|------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| a new API endpoint                 | `REST…QueryParams` / `…RequestBody` / `…ResponseBody` (and `API…` objects) in the file of its resource, a member in `APIEndpoint` (`api/common.ts`)                                                  |
| a new API category                 | `api/<category>.ts` or `api/<category>/`, exported from `api/index.ts`                                                                                                                               |
| a new EventSub subscription type   | the `…Event` in `eventsub/events/<category>/`, its `…Condition` in `conditions.ts`, both unions (`EventSubEventPayload`, `EventSubSubscriptionCondition`) and a member in `EventSubSubscriptionType` |
| a new version of an EventSub type  | `…EventV2` in the file of version 1, the `@version` of its `EventSubSubscriptionType` member                                                                                                         |
| a new scope                        | a member in `AccessTokenScopes` (`authentication/scopes.ts`)                                                                                                                                         |
| a field / enum value from the docs | the interface or enum that already describes the object – never a copy                                                                                                                               |

## Naming Conventions

| Kind                                                    | Pattern                                                    | Example                                                 |
|---------------------------------------------------------|------------------------------------------------------------|---------------------------------------------------------|
| API data object (`data[]`) / nested object              | `API<Thing>` / `API<Thing><Part>`                          | `APICheermote`, `APICheermoteTier`                      |
| API enum                                                | `API<Thing><Field>`                                        | `APICheermotesType`                                     |
| Query parameters (a single parameter: `…QueryParam`)    | `REST<Method><Thing>QueryParams`                           | `RESTGetStreamsQueryParams`                             |
| Request body (nested parts `…RequestBodyParam`/`…Data`) | `REST<Method><Thing>RequestBody`                           | `RESTPostPollRequestBody`                               |
| Response body                                           | `REST<Method><Thing>ResponseBody`                          | `RESTGetStreamsResponseBody`                            |
| Requests to `id.twitch.tv/oauth2`                       | the same `REST…` names                                     | `RESTPostRefreshTokenRequestBody`                       |
| OAuth2 data that is no HTTP body                        | `OAuth2…`                                                  | `OAuth2AuthorizeQueryParams`, `OAuth2GrantType`         |
| EventSub event payload / condition                      | `<EventName>Event` (`…EventV2`) / `<EventName>Condition`   | `ChannelBanEvent`, `ChannelModerateEventV2`             |
| EventSub infrastructure                                 | `EventSub…`                                                | `EventSubSubscription`, `EventSubWebSocketMessage`      |
| Shared field sets                                       | `Event<Role>`, `<Role>Condition`                           | `EventBroadcaster`, `ModeratorCondition`                |

- `<Method>` is `Get`, `Post`, `Put`, `Patch` or `Delete`; `<Thing>` follows the name of the endpoint.
- Responses usually contain a `data` array: they extend `RESTResponseBody<T>` or `RESTPaginatedResponseBody<T>`.
- Enum members are PascalCase, the value is the exact string of the API (`Approved = "approved"`).
- Acronyms are upper case (`VIP`, `PKCE`, `OIDC`), the spelling is `WebSocket`.

## Type Rules

- Field names exactly as in the API (snake_case).
- Request data (query parameters, request bodies, EventSub conditions): a field is optional (`?`) unless the docs mark
  it as required.
- Response data, data objects and event payloads: every field is required unless the docs say it can be missing
  ("the object doesn't include this field if …") – then `?`. Event payloads have no optional fields.
- `exactOptionalPropertyTypes` is on – never add `| undefined`.
- `| null` only when the docs say the field can be null (*Nullable*, "Is **null** if …") – missing (`?`) and null
  are different things.
- Objects are `interface`s (ESLint enforces it), unions and literal types are `type`s. Fixed string values are an
  `enum`.
- No duplicated shapes: reuse or extend an existing interface. A variant with fewer fields uses `Omit<Full, "a" | "b">`
  instead of a second interface; events whose field lists differ don't extend each other.
- Paginated query parameters extend `RESTPaginationQueryParams` (`first`, `after`, `before`) – Twitch supports them even
  where the docs list only some. Repeatable query parameters (`?id=1&id=2`) stay a single `string`.
- No runtime code: no functions, classes or constants – enums are the only values.

## Documentation Comments

Every exported type and every field or enum member has a description taken from the docs:

```ts
/**
 * The query parameters for the *Get Streams* endpoint.
 *
 * @remarks Every further sentence of the docs on its own line.
 * A second remark.
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-streams
 */
export interface RESTGetStreamsQueryParams extends RESTPaginationQueryParams {
    /**
     * A user ID used to filter the list of streams.
     *
     * @remarks You may specify a maximum of 100 IDs.
     */
    user_id?: string;
}
```

- The first sentence is the summary, every further sentence goes into `@remarks`, one per line.
- `@see` links to the exact anchor of the docs page: `/docs/api/reference/<category>#…`,
  `/docs/eventsub/reference/<category>#…`, `/docs/authentication/<page>#…`.
- Further tags: `@deprecated` for deprecated fields, `@httpMethod` on `APIEndpoint` / `OAuth2Endpoint` members,
  `@version` on `EventSubSubscriptionType` members.

## Formatting

ESLint (`npm run lint:check`, `npm run lint:fix` fixes most of it) checks:

- objects are `interface`s, every import is an `import type`
- double quotes, no spaces inside braces (`{a, b}`), trailing commas in multiline lists, no multiple spaces
- file names in camelCase, interfaces, type aliases and enums in PascalCase
- no runtime code: no classes, functions, variables or statements on the top level and no default exports

The [`.editorconfig`](https://github.com/twive-app/twitch-dev-types/blob/main/.editorconfig) sets the rest: 4 spaces
(2 in YAML), LF, a final newline and at most 120 characters per line. Lint-staged runs `eslint --fix` on the staged
files before every commit.
