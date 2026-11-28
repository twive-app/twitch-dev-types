# Codebase Structure

This document outlines the structure of the projects codebase, detailing the organization of directories and files, 
as well as the naming conventions used for exported types and interfaces.

**NOTE**: This document is intended for contributors and maintainers of the project to ensure consistency and clarity 
in the codebase.

## Directory and Files

The project is organized into the following three main directories:

```
/ api
    ...
/ authentication
    ...
/ eventsub
    ...
```

`api` - This directory contains all types and interfaces related to [Twitch API Endpoints](https://dev.twitch.tv/docs/api/reference/).
Every category page of the API reference (e.g., Chat, Moderation, Streams) maps to either a single file
(`api/<category>.ts`, e.g. `raids.ts`) or – when the category covers several (sub-)resources – a folder
(`api/<category>/`) with one file per (sub-)resource.

`authentication` - This directory contains all types and interfaces related to [Twitch Authentication](https://dev.twitch.tv/docs/authentication/), 
such as OAuth scopes.

`eventsub` - This directory contains all types and interfaces related to [Twitch EventSub](https://dev.twitch.tv/docs/eventsub/), 
including subscription types and event payloads.

### `events` Directory
- Within the `eventsub` directory, there is an `events` subdirectory that contains types and interfaces 
for individual EventSub event payloads.

- The events are grouped like the [EventSub reference](https://dev.twitch.tv/docs/eventsub/reference): one subdirectory
  per docs category (e.g., `channel`, `channelModeration`, `chat`, `hypeTrain`) with one file per subscription type.
  Categories with only one subscription type are a single file (`conduit.ts`, `drop.ts`, `extension.ts`).
- A newer version of a subscription type (e.g., `ChannelModerateEventV2`) lives in the same file as version 1.
- The conditions of all subscription types are in `eventsub/conditions.ts`.

- Each event is organized into its own file, named according to the event it represents 
(e.g., `channelBan.ts`, `streamOnline.ts`).

### `common.ts` Files
- Some directory contain a `common.ts` file that includes shared types and interfaces used across multiple files 
within that directory.

### `index.ts` Files
- Each directory contains an `index.ts` file that exports all types and interfaces defined within that directory.

- The **root `index.ts`** file exports all types and interfaces from this project, providing a single entry point for 
users to import the types they need.

## Naming Conventions

The exported types and interfaces are separated into four main parts:

- Everything exported with the `API` prefix represents data from the **Twitch REST API**.

- Everything exported with the `OAuth2` prefix represents data that is related to the **Twitch OAuth2 Grant Flows**
  and is not the body of an HTTP request, e.g. the authorization query parameters, the redirect parameters, ID token
  claims and shared enums like `OAuth2Endpoint` or `OAuth2GrantType`.
    - Requests to the Twitch authorization server (`https://id.twitch.tv/oauth2/...`) use the same
      `REST<Method><Thing>RequestBody|ResponseBody` names as the Twitch REST API,
      e.g. `RESTPostRefreshTokenRequestBody` or `RESTGetValidateTokenResponseBody`.

- Everything exported with the `EventSub` prefix represents data that comes from or is related to the **Twitch EventSub**.
    - EventSub event payloads does not have this prefix, because their generally follow this structure: 
        `<EventName>Event` where `<EventName>` indicates the specific event.
        - For example: `ChannelBanEvent` or `StreamOnlineEvent`
        - **NOTE**: EventSub event payloads are versioned, so if an event has a version 1 and 2, it will indicate the v2 event 
        at the end of the type name. For example: `ChannelModerateEventV2` or `AutomodMessageHoldEventV2`

- Everything exported with the `REST` prefix represents a payload that is related to the **Twitch REST API**.
    - The following represents the structure: 
    `REST<HttpMethod><Type><QueryParams|QueryParam|RequestBody|RequestBodyParam|RequestBodyData|ResponseBody|FormData>`
    where the suffix represents what it will be used for.
        - `...QueryParams` – the query parameters of the request (`...QueryParam` for an enum/type of a single parameter).
        - `...RequestBody` – the JSON body of the request (`...RequestBodyParam` / `...RequestBodyData` for nested parts).
        - `...ResponseBody` – the JSON body of the response.
        - For example: `RESTGetStreamsQueryParams` or `RESTPostPredictionResponseBody`
        - Some exported types do not follow this structure, but are still related to the **Twitch REST API**.
    - Every Type that ends with `...ResponseBody` represents the expected payload returned from the **Twitch REST API**
    and usually includes the `data` field which contains an array of the actual data.
- There are some types that do not follow any of the above conventions, these are usually utility types or types that 
are used in multiple places.
