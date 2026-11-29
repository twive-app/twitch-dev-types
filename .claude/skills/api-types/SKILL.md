---
name: api-types
description: Add or change Twitch API (Helix) typings in api/ – endpoints, query parameters, request and response bodies, data objects, enums, the APIEndpoint enum and exports. Use for any new endpoint, changed field or API category work.
---

# Twitch API types (`api/`)

Read the docs section first (skill `twitch-docs`): `https://dev.twitch.tv/docs/api/reference/<category>.md`. Every
endpoint section has *Authorization*, *URL*, *Request Query Parameters*, *Request Body*, *Response Body* and
examples. Type exactly what the field lists say.

## 1. Where the code goes

- One docs category = one file `api/<category>.ts` (single resource: `polls.ts`, `raids.ts`, `whispers.ts`) or one
  folder `api/<category>/` (several resources, one file per resource named after the noun its endpoints share:
  `channelPoints/customReward.ts` holds Create/Get/Update/Delete Custom Reward). Never a folder with a single file –
  turn a file into a folder when a second resource arrives, and back.
- Folder and file names are camelCase of the docs slug: `channel-points` → `channelPoints`, `guest-star` →
  `guestStar`, `ccls` → `ccls.ts`.
- Shared shapes: within a folder → `api/<category>/common.ts` (e.g. `games/common.ts`, `teams/common.ts`); across
  categories → `api/common.ts` (`RESTResponseBody`, `RESTPaginatedResponseBody`, `RESTPaginationQueryParams`,
  `RESTErrorResponseBody`, `APIPartialUser`, `APIImageSet`, `APIDateRange`, `APIMaxPerStreamSetting`,
  `APIMaxPerUserPerStreamSetting`, `APIGlobalCooldownSetting`, `APIEndpoint`).
- An endpoint exists once in the package. If the docs move it to another category, move its types (duplicate exports
  break the build with TS2308).
- Exports: every file is in the `index.ts` of its folder (`export * from "./customReward";`, alphabetical, `common`
  included); a new category also goes into `api/index.ts` (alphabetical).

## 2. Layout of a file

```ts
import type {APIImageSet, RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";

// 1. enums and data objects of the resource (API…), the ones used by others first
// 2. per endpoint, in the order of the docs: …QueryParams → …RequestBody (+ …RequestBodyParam / …RequestBodyData)
//    → …ResponseBody, plus endpoint-specific enums (…QueryParam, …RequestBodyParam) next to their endpoint
```

Only `import type`, relative paths without extension, no default exports, no runtime code.

## 3. Names

| What                                          | Pattern                                         | Example                                                                     |
|-----------------------------------------------|-------------------------------------------------|-----------------------------------------------------------------------------|
| object in the response `data`                 | `API<Thing>`                                    | `APIPoll`, `APISharedChatSession`                                           |
| nested object                                 | `API<Thing><Part>`                              | `APIPollChoice`, `APICheermoteTier`                                         |
| enum of a data field                          | `API<Thing><Field>`                             | `APIPollStatus`, `APICheermotesType`                                        |
| query parameters                              | `REST<Method><Endpoint>QueryParams`             | `RESTGetPollsQueryParams`                                                   |
| enum of one query parameter                   | `REST<Method><Endpoint><Param>QueryParam`       | `RESTGetVideosSortQueryParam`                                               |
| JSON request body                             | `REST<Method><Endpoint>RequestBody`             | `RESTPostPollRequestBody`                                                   |
| object in a body array / enum of a body field | `REST<Method><Endpoint><Field>RequestBodyParam` | `RESTPostPollChoiceRequestBodyParam`, `RESTPatchPollStatusRequestBodyParam` |
| object in a body `data` field                 | `REST<Method><Endpoint>RequestBodyData`         | `RESTPostBanUserRequestBodyData`                                            |
| response body                                 | `REST<Method><Endpoint>ResponseBody`            | `RESTGetPollsResponseBody`                                                  |
| fields several types share                    | `APIBase<Thing>` / `RESTBase<Method><Thing>…`   | `APIBaseAnalytics`, `RESTBaseGetAnalyticsQueryParams`                       |
| `APIEndpoint` member                          | endpoint title in PascalCase                    | `GetPolls`, `SendAShoutout`                                                 |

- `<Method>`: `Get`, `Post`, `Put`, `Patch`, `Delete` – the HTTP method from the *URL* section, not the docs verb.
- `<Endpoint>`: the endpoint title without the verb the method already says: *Create Poll* → `Post` + `Poll`,
  *End Poll* → `Patch` + `Poll`, *Get Polls* → `Get` + `Polls`, *Cancel a raid* → `Delete` + `Raid`. Keep words the
  method doesn't express: *Ban User* → `RESTPostBanUser…`, *Warn Chat User* → `RESTPostWarnChatUser…`.
- PascalCase enum members, value = the exact API string (`Active = "ACTIVE"`, `WatchParty = "watch_party"`).
- Acronyms upper case in names: `VIP`, `VOD`, `URL`, `PKCE`, `OIDC` (`RESTGetVIPsQueryParams`,
  `RESTPostClipFromVODQueryParams`); `Id` is a word (`APIContentClassificationLabelId`, `IdToken`), `OpenID` and
  `WebSocket` are spelled like that.

## 4. From the docs to TypeScript

| Docs                                      | TypeScript                                                                                      |
|-------------------------------------------|-------------------------------------------------------------------------------------------------|
| String                                    | `string` (also IDs, dates in RFC3339, URLs)                                                     |
| Integer, Int64, Float, Number             | `number`                                                                                        |
| Boolean                                   | `boolean`                                                                                       |
| Object                                    | a named interface (`API…`), never an inline object type (only exception: `pagination`)          |
| Object[] / String[]                       | `APIThing[]` / `string[]`                                                                       |
| *Possible values* / fixed list of strings | an `enum` (ranges like "5 to 60" stay `number` with a `@remarks`)                               |
| map keyed by IDs or names                 | a `type` with an index signature (`[key: string]: APIThing`), see `APIUserActiveExtensionsList` |
| *Nullable*, "is **null** if …"            | `X \| null` – only then                                                                         |

**Optional or not:**
- Query parameters and request bodies: a field is optional (`?`) unless the docs mark it *Required* / **Yes**.
  "Required if …" (conditionally required) stays optional with the condition in `@remarks`.
- Response bodies and data objects: every field is required, **unless** the docs say it can be missing ("the object
  doesn't include this field if …", "only included when …") → `?` with that sentence in `@remarks`
  (`APIPoll.ended_at`). Missing ≠ null: never write `?` for nullable or `| null` for missing.
- `exactOptionalPropertyTypes` is on – never add `| undefined`.

**Query parameters:**
- Paginated endpoints (docs list `first`, `after` or `before`, or the response has `pagination`): the query
  parameters `extend RESTPaginationQueryParams` and don't repeat those fields – even when the docs list only some of
  them; Twitch supports all three.
- Repeatable parameters (`&id=1&id=2`) stay a single `string`; the docs' "You may specify a maximum of 100 IDs" and
  the example go into `@remarks`.
- Fixed values → a `…QueryParam` enum next to the endpoint (`RESTGetStreamsTypeQueryParam`,
  `RESTGetCustomRewardRedemptionSortQueryParam`).
- Parameters that are both query and body (rare): type them where the docs put them.

**Request bodies:**
- Only for JSON bodies. Form or query-only requests have no `…RequestBody`.
- Array items and nested objects get their own `…RequestBodyParam` / `…RequestBodyData` interface.

**Response bodies:**
- `data` is a list → `extends RESTResponseBody<APIThing> {}` (empty body `{}` – ESLint allows empty interfaces).
- `data` + `pagination` → `extends RESTPaginatedResponseBody<APIThing> {}`.
- Extra top-level fields (`total`, `date_range` …) → extend and add them (`RESTGetChannelFollowersResponseBody`).
- `data` is a single object (Get Channel Stream Schedule) or the body has no `data` → its own interface with explicit
  fields; a variant without some fields uses `Omit<…>` (`RESTPostChannelStreamScheduleSegmentResponseBody`).
- No response body (204 No Content) → no `…ResponseBody`.

**Reuse instead of copies:**
- The same object in several endpoints → one `API…` interface (the `@see` points to the first endpoint that returns
  it).
- A variant with fewer fields → `Omit<Full, "a"|"b">`; a variant with all fields plus more → `extends Full`.
- Shared field sets of several request/response types → a `Base` interface in the folder's `common.ts`.
- Different endpoints keep their own `REST…` types even if they look alike today (one per endpoint, empty `extends`
  is fine).

**Style details:** union types without spaces (`APIUserChatColor|string`), string literal unions only when the docs
allow arbitrary strings besides known ones (`color: APIUserChatColor|string`) or for a pattern (template literal
`` `whisper-${string}` ``).

## 5. Documentation comments

Every exported type, field and enum member has a description from the docs. First sentence = summary, every further
sentence in `@remarks`, one per line, max. 120 characters per line.

```ts
/**
 * The query parameters for the *Get Polls* endpoint.
 *
 * @remarks Gets a list of polls that the broadcaster created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
 */
export interface RESTGetPollsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster that created the polls.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
}
```

| Type            | Summary                                                                | `@remarks`               |
|-----------------|------------------------------------------------------------------------|--------------------------|
| `…QueryParams`  | `The query parameters for the *<Endpoint title>* endpoint.`            | the endpoint description |
| `…RequestBody`  | `The request body for the *<Endpoint title>* endpoint.`                | the endpoint description |
| `…ResponseBody` | the docs description of the response (`data`), e.g. "A list of polls." | further sentences        |
| `API…`, enums   | what the object/value is                                               | further sentences        |

- `@see` on every exported type: `https://dev.twitch.tv/docs/api/reference/<category>#<anchor>` (anchor from the
  `{#…}` in the markdown heading, never guessed).
- Keep the docs' formatting: parameter and field names in `*italics*`, literal values in `**bold**`, code in
  backticks, links as `{@link https://… Text}`.
- Enum members: the docs description of the value.
- Deprecated fields/endpoints: `@deprecated <the docs' wording>` (date, replacement). Keep them until the docs drop
  them – then removing is a breaking change.
- Beta endpoints: `@remarks Currently in **beta**.` on the `APIEndpoint` member.

## 6. `APIEndpoint` (`api/common.ts`)

One member per endpoint, in the order of the API reference, name = endpoint title in PascalCase, value = the full URL
(several members may share a URL):

```ts
    /**
     * Gets a list of polls that the broadcaster created.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
     */
    GetPolls = "https://api.twitch.tv/helix/polls",
```

Check method and URL on every change of the endpoint.

## 7. Scopes

A scope in an endpoint's *Authorization* that `AccessTokenScopes` doesn't have yet → add it (skill
`authentication-types`) and list the endpoint in the scope's `@remarks`.

## 8. Done when

- `npm run typecheck`, `npm run lint:check` and `npm run build` pass (remove the build output again:
  `git clean -fdX -- api authentication eventsub index.*`).
- Every type, field and enum member is documented, every type has a working `@see` anchor.
- `index.ts` files and `APIEndpoint` are updated.
- Commit types follow the impact for users: new endpoint/field → `feat(api)`, correction → `fix(api)`, only JSDoc →
  `docs(api)`, renamed/removed/narrowed → `feat(api)!` with `BREAKING CHANGE:`.
