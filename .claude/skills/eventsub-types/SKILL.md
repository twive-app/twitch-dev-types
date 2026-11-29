---
name: eventsub-types
description: Add or change EventSub typings in eventsub/ – subscription types and versions, event payloads, conditions, the subscription type enum, the unions, WebSocket and webhook messages and transports. Use for any EventSub change.
---

# EventSub types (`eventsub/`)

Read the docs section first (skill `twitch-docs`): `https://dev.twitch.tv/docs/eventsub/reference/<category>.md`.
Every subscription type has *Subscription* (type, version), *Authorization* (scopes), *Subscription Request Body*
(`condition.*` fields), *Event Payload* (`event.*` fields) and examples.

## 1. Where the code goes

```
eventsub/
├── common.ts         EventSubEventPayload (union of all events), EventSubTransportMethod, EventSubConduitTransport
├── conditions.ts     all conditions + the bases BroadcasterCondition, ModeratorCondition, UserCondition
├── subscription.ts   EventSubSubscriptionType, EventSubSubscriptionStatus, EventSubSubscriptionCondition (union),
│                     EventSubSubscription, EventSubSubscriptionVersion, EventSubSubscriptionTransport
├── webhook.ts        webhook headers, message types, request bodies, webhook transports
├── websocket.ts      WebSocket messages, session, metadata, payloads, WebSocket transports
└── events/
    ├── common.ts     EventBroadcaster, EventUser, EventModerator
    ├── <category>/   one file per subscription type + common.ts for what several types share + index.ts
    └── conduit.ts, drop.ts, extension.ts   categories with a single type are a single file
```

- Category folder = camelCase of the docs slug (`channel-moderation` → `channelModeration`, `hype-train` →
  `hypeTrain`). A category with one type is a file `events/<category>.ts`; it becomes a folder with the second type.
- File = the subscription type without dots, camelCase: `channel.chat.message_delete` → `channelChatMessageDelete.ts`,
  `stream.online` → `streamOnline.ts`.
- Version 2 of a type lives in the **same file** as version 1.
- Every file is exported from its folder's `index.ts` (alphabetical, `common` included).

## 2. Names

| What                                          | Pattern                        | Example                                                                   |
|-----------------------------------------------|--------------------------------|---------------------------------------------------------------------------|
| event payload                                 | `<EventName>Event`             | `ChannelBanEvent`, `StreamOnlineEvent`                                    |
| payload of version 2                          | `<EventName>EventV2`           | `ChannelModerateEventV2`                                                  |
| condition                                     | `<EventName>Condition`         | `ChannelBanCondition`                                                     |
| nested object                                 | `<EventName><Thing>`           | `ChannelChatMessageFragmentEmote`, `ChannelPredictionOutcomeTopPredictor` |
| shared in a category (`<category>/common.ts`) | `<common prefix><Thing>`       | `ChannelPollChoice`, `ChannelSubscriptionTier`, `CharityAmountData`       |
| enum of a field                               | `<EventName or prefix><Field>` | `StreamOnlineType`, `ChannelModerateAction`, `ChannelPollEndStatus`       |
| changed nested type / enum in v2              | `…V2`                          | `ChannelModerateActionV2`, `ChannelPointsAutomaticRewardRedemptionV2`     |
| infrastructure                                | `EventSub…`                    | `EventSubWebSocketMessage`, `EventSubWebhookRequestHeader`                |
| `EventSubSubscriptionType` member             | `<EventName>`                  | `ChannelBan = "channel.ban"`                                              |

`<EventName>` is the docs title in PascalCase (*Channel Points Custom Reward Add* →
`ChannelPointsCustomRewardAdd`). Acronyms upper case (`ChannelVIPAddEvent`), `WebSocket` with a capital S. The shared
field sets are `EventBroadcaster`, `EventUser`, `EventModerator` and `BroadcasterCondition`, `ModeratorCondition`,
`UserCondition` – no `Base` prefix in EventSub.

## 3. A new subscription type – all steps

Example: `channel.foo.bar` version 1 in the category `channel`.

1. **Payload** `ChannelFooBarEvent` in `events/channel/channelFooBar.ts` (see [4](#4-payloads)).
2. **Export** it in `events/channel/index.ts`.
3. **Condition** `ChannelFooBarCondition` in `conditions.ts`, in the order of the docs' subscription types list.
4. **Unions**: the event in `EventSubEventPayload` (`common.ts`), the condition in `EventSubSubscriptionCondition`
   (`subscription.ts`) – both alphabetical, one `| Type` per line, a `V2` right after its v1.
5. **Type enum** member in `EventSubSubscriptionType`, in the order of the docs' subscription types list:
   ```ts
       /**
        * <the one-line description from the subscription types list>
        *
        * @version 1
        * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-foo-bar
        */
       ChannelFooBar = "channel.foo.bar",
   ```
   `@version` lists every version the docs offer: `1`, `2`, `1 | 2` or `beta`.
6. **Scopes** from *Authorization* that `AccessTokenScopes` doesn't have → add them (skill `authentication-types`);
   list the subscription type in the scope's `@remarks` (`EventSub: …`).

## 4. Payloads

**Fields** come from *Event Payload* (`event.*`), with the same mapping as the API:

| Docs                                       | TypeScript                                                        |
|--------------------------------------------|-------------------------------------------------------------------|
| String / Integer / Boolean                 | `string` / `number` / `boolean` – IDs and timestamps are `string` |
| Object / Object[]                          | a named interface / `Thing[]` – never an inline object type       |
| *Possible values*                          | an `enum`                                                         |
| *Nullable*, "is **null** if …"             | `X\|null`                                                         |
| empty object `{}` (a marker like `unraid`) | `Record<string, never>` (with `\|null` when nullable)             |

- Payload fields are **never optional**: EventSub always sends every documented field; fields that only exist for
  some actions or notice types are documented as nullable and become `X|null` (`channel.moderate`,
  `channel.chat.notification`).
- `exactOptionalPropertyTypes` is on – no `| undefined`.

**Shared fields:**

- Exact triples → `extends`: `broadcaster_user_id/_login/_name` → `EventBroadcaster`, `user_id/_login/_name` →
  `EventUser`, `moderator_user_id/_login/_name` → `EventModerator` (combine them: `extends EventBroadcaster,
  EventUser, EventModerator`). Other prefixes (`from_broadcaster_…`, `requester_…`, `host_broadcaster_…`) are spelled
  out or get their own interface (`ChannelSharedChatSessionHost`).
- Objects several types of a category share → `<category>/common.ts` (`ChannelPollChoice`, `ChannelChatBadge`).
- A variant with **fewer** fields → `Omit<Full, "a"|"b">`, as field type or base:
  `choices: Omit<ChannelPollChoice, "bits_votes"|"channel_points_votes"|"votes">[]`,
  `HypeTrainProgressEvent extends Omit<HypeTrainBeginEvent, …>`.
- A variant with **all** fields plus more → `extends` (`ChannelGoalEndEvent extends ChannelGoalBeginEvent`,
  `CharityCampaignStartEvent extends CharityCampaignProgressEvent`).
- Payloads whose field lists differ in both directions don't extend each other.

**Versions:**

- `…EventV2` in the file of v1. Extend v1 or `Omit` from it where most fields match
  (`ChannelModerateEventV2 extends Omit<ChannelModerateEvent, "action">`); changed nested types and enums get `V2`.
- When the docs only describe the current version of a type (e.g. `channel.follow` 2, `channel.update` 2), the payload
  has no `V2` suffix – `@version` says which version it is.

**Special cases:**

- Batched types (`drop.entitlement.grant`) send `events[]` – the payload type describes one entry
  (`DropEntitlementGrantEvent` with `id` and `data`).
- Webhook-only or WebSocket-only types: say so in `@remarks` ("This subscription type is only supported by
  Webhooks.").

## 5. Conditions

From *Subscription Request Body*, the `condition.*` fields:

```ts
/**
 * The condition of the *Channel Foo Bar* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-foo-bar
 */
export interface ChannelFooBarCondition extends BroadcasterCondition, ModeratorCondition {}
```

- `broadcaster_user_id` → `BroadcasterCondition`, `moderator_user_id` → `ModeratorCondition`, `user_id` →
  `UserCondition`; combine them, the bases don't extend each other. Other fields are written out
  (`from_broadcaster_user_id`, `reward_id`, `client_id`, `conduit_id` …).
- *Required* → required, otherwise optional – conditions are request data.
- Several types with exactly the same condition may share one (`ChannelGoalsCondition` for the goal types); otherwise
  one condition per type, even when empty (`extends BroadcasterCondition {}`).

## 6. Documentation comments

Every exported type, field and enum member has a description from the docs; first sentence summary, further
sentences in `@remarks` (one per line, max. 120 characters).

| Type                              | Summary                                                                                                                                                    | `@see`                         |
|-----------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------|
| `…Event`                          | the first sentence of the section intro, e.g. "The `stream.online` subscription type sends a notification when the specified broadcaster starts a stream." | the section of the type        |
| `…Condition`                      | `The condition of the *<Title>* subscription type.`                                                                                                        | the section of the type        |
| nested objects, enums             | what it is                                                                                                                                                 | the first section that uses it |
| `EventSubSubscriptionType` member | the one-liner of the subscription types list                                                                                                               | the section, plus `@version`   |

- Field descriptions from the payload table; for enum fields the values may be repeated in `@remarks` ("Valid values
  are: **live**, **playlist** …").
- Keep the docs' formatting: `*field*`, `**value**`, backticks, `{@link https://… Text}`.
- `@deprecated <docs wording>` for fields the docs mark as deprecated or "Not supported" (`bits_voting` of polls).

## 7. Infrastructure

- `websocket.ts`: `EventSubWebSocketMessage` = metadata + payload. Metadata has `subscription_type` /
  `subscription_version` only on notification and revocation messages. Payload variants: welcome, reconnect
  (session), notification, revocation, keepalive (`Record<string, never>`). Links → `/docs/eventsub/websocket-reference#…`.
- `webhook.ts`: headers (`EventSubWebhookRequestHeader`), message types, the notification, batched notification,
  verification challenge and revocation bodies. Links → `/docs/eventsub/handling-webhook-events#…`.
- `subscription.ts`: `EventSubSubscription` and its status from *Get EventSub Subscriptions*;
  `EventSubSubscriptionVersion` = `"1"|"2"|"beta"`.
- Transports: what you **send** (Create EventSub Subscription: `EventSubWebhookTransport` with `secret`,
  `EventSubWebSocketSubscriptionTransport`, `EventSubConduitTransport`) differs from what Twitch **returns** in a
  subscription (`EventSubSubscriptionTransport`: `EventSubWebhookSubscriptionTransport` without secret,
  `EventSubWebSocketTransport` with `connected_at`/`disconnected_at`, `EventSubConduitTransport`). Check both sides
  when transport changes. Transport `method` fields are narrowed to their `EventSubTransportMethod` member.

## 8. Done when

- `npm run typecheck`, `npm run lint:check` and `npm run build` pass (remove the build output again:
  `git clean -fdX -- api authentication eventsub index.*`).
- All steps of section 3 are done for a new type; every type, field and enum member is documented with a working
  `@see` anchor.
- Commit types: new type/version/field → `feat(eventsub)`, correction → `fix(eventsub)`, only JSDoc →
  `docs(eventsub)`, renamed/removed/narrowed → `feat(eventsub)!` with `BREAKING CHANGE:`.
