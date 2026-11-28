---
name: authentication-types
description: Change typings in authentication/ – OAuth2 grant flows (authorization code, PKCE, implicit, client credentials, device code), OIDC, token validation, refresh and revocation, OAuth2Endpoint, OAuth2GrantType and the AccessTokenScopes enum. Use for auth changes and whenever a new scope appears.
---

# Authentication types (`authentication/`)

Source: the authentication pages (skill `twitch-docs`), all as `.md`:
`/docs/authentication/getting-tokens-oauth` (implicit, authorization code, PKCE, client credentials, device code),
`getting-tokens-oidc`, `validate-tokens`, `refresh-tokens`, `revoke-tokens`, `scopes`. Their parameter tables are
the source; the field order in the types follows the tables.

## 1. Files

| File                                                    | Content                                                                                                                                                                                                                                                                           |
|---------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `common.ts`                                             | `OAuth2Endpoint`, `OAuth2GrantType`, `OAuth2ErrorResponseBody`, the bases `RESTBaseTokenRequestBody`, `RESTBaseTokenResponseBody`, `RESTBaseUserTokenResponseBody`                                                                                                                |
| `authorize.ts`                                          | the `/authorize` request (`OAuth2AuthorizeQueryParams`, `OAuth2AuthorizeResponseType`, `OAuth2CodeChallengeMethod`) and the redirect back (`OAuth2AuthorizeCodeSuccessParams`, `OAuth2AuthorizeTokenSuccessParams`, `OAuth2AuthorizeSuccessParams`, `OAuth2AuthorizeErrorParams`) |
| `token.ts`                                              | token requests and responses of the client credentials, authorization code, PKCE and OIDC flows                                                                                                                                                                                   |
| `deviceCode.ts`                                         | device code request/response and its token request/response                                                                                                                                                                                                                       |
| `refreshToken.ts`, `revokeToken.ts`, `validateToken.ts` | one HTTP step each                                                                                                                                                                                                                                                                |
| `oidc.ts`                                               | requested claims, claims, ID token payload, UserInfo and OpenID configuration responses                                                                                                                                                                                           |
| `scopes.ts`                                             | `AccessTokenScopes`                                                                                                                                                                                                                                                               |

New files are exported from `authentication/index.ts` (alphabetical).

## 2. Names

| What                                                                                                    | Pattern                                                     | Example                                                                                         |
|---------------------------------------------------------------------------------------------------------|-------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| HTTP request to `id.twitch.tv/oauth2`                                                                   | `REST<Method><Thing>RequestBody` / `…QueryParams`           | `RESTPostRefreshTokenRequestBody`, `RESTPostRevokeTokenRequestBody`                             |
| its response                                                                                            | `REST<Method><Thing>ResponseBody`                           | `RESTGetValidateTokenResponseBody`, `RESTGetUserInfoResponseBody`                               |
| token request of a flow                                                                                 | `RESTPost<Flow>GrantFlowTokenRequestBody` / `…ResponseBody` | `RESTPostPKCEAuthorizationCodeGrantFlowTokenRequestBody`                                        |
| shared fields of requests/responses                                                                     | `RESTBase<Thing>`                                           | `RESTBaseTokenRequestBody`, `RESTBaseUserTokenResponseBody`                                     |
| everything that is not an HTTP body: the authorize query, the redirect parameters, claims, shared enums | `OAuth2<Thing>` (bases `OAuth2Base<Thing>`)                 | `OAuth2AuthorizeQueryParams`, `OAuth2IdTokenPayload`, `OAuth2BaseAuthorizeSuccessParams`        |
| `OAuth2Endpoint` member                                                                                 | what it does                                                | `Authorize`, `Token`, `Device`, `Validate`, `Revoke`, `UserInfo`, `Keys`, `OpenIDConfiguration` |
| scope                                                                                                   | `AccessTokenScopes.<ScopeInPascalCase>`                     | `ChannelReadVIPs = "channel:read:vips"`, `OpenID = "openid"`                                    |

Acronyms upper case (`PKCE`, `OIDC`, `VIPs`); `Id` is a word (`OAuth2IdTokenPayload`); `OpenID`.

## 3. Rules

- Requests are form-encoded (`application/x-www-form-urlencoded`) or query strings – their fields are still typed as
  `…RequestBody` / `…QueryParams` objects.
- A field is optional unless the parameter table marks it required; a field required only for one client type stays
  optional with the condition in `@remarks` (`client_secret` of refresh and PKCE: public clients don't send it).
- `grant_type` of each token request is narrowed to its member (`grant_type: OAuth2GrantType.RefreshToken`) with the
  description "Must be set to `refresh_token`.". The flows that share a grant type differ by their other fields.
- Space-separated lists in requests (`scope` of `/authorize`, `scopes` of the device flow) stay `string`; lists in
  responses are arrays: `scope: AccessTokenScopes[]`.
- Responses: required unless the docs say a field can be missing (`?`); `| null` only when the docs say null
  (`RESTGetValidateTokenResponseBody.login`, `user_id`, `scopes` for app access tokens).
- Variants share fields through bases: user token responses `extends RESTBaseUserTokenResponseBody`, app token
  responses `extends RESTBaseTokenResponseBody`, the success redirects `extends OAuth2BaseAuthorizeSuccessParams`;
  identical responses are an empty `extends … {}`.
- One `OAuth2AuthorizeQueryParams` for all flows: flow-specific parameters (`code_challenge`, `nonce`, `claims`) are
  optional with `@remarks` saying which flow uses them.

## 4. `OAuth2Endpoint` and `OAuth2GrantType` (`common.ts`)

```ts
    /**
     * Validates an access token.
     *
     * @remarks <further sentences from the docs>
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/authentication/validate-tokens
     */
    Validate = "https://id.twitch.tv/oauth2/validate",
```

Every endpoint the docs use is a member (full URL, `@httpMethod`, `@see`); every `grant_type` value is a member of
`OAuth2GrantType`.

## 5. Scopes (`scopes.ts`)

- Order of the scopes page: the Twitch API / EventSub scopes, then the IRC scopes (`chat:edit`, `chat:read`), then
  `openid` (from the OIDC page).
- Member = PascalCase of the parts (`moderator:manage:banned_users` → `ModeratorManageBannedUsers`), value = the
  scope.
- JSDoc: the scope's description from the page as summary, then in `@remarks` the lists from the page:
  ```ts
      /**
       * View Bits-related products and redemptions for a channel.
       *
       * @remarks Twitch API: Get Custom Power-up, Get Bits Leaderboard.
       * EventSub: Channel Bits Use, Channel Cheer, Channel Custom Power-ups Redemption Add.
       */
      BitsRead = "bits:read",
  ```
- A new scope found anywhere (an API endpoint's or an EventSub type's *Authorization*) is added here, and the
  endpoint/type is added to the `@remarks` of every scope it uses.

## 6. Documentation comments

As everywhere: summary from the docs, further sentences in `@remarks` (one per line, max. 120 characters), `@see`
to the exact section (`https://dev.twitch.tv/docs/authentication/<page>#<anchor>` – anchors from the `{#…}` in the
markdown headings). Request types: "The request body for …" / "The query parameters for …" with the flow or step
named; enum members describe the value.

## 7. Done when

- `npm run typecheck`, `npm run lint:check` and `npm run build` pass (remove the build output again:
  `git clean -fdX -- api authentication eventsub index.*`).
- Every type, field and member is documented, `@see` anchors exist.
- Commit types: new flow/field/scope → `feat(authentication)`, correction → `fix(authentication)`, only JSDoc →
  `docs(authentication)`, renamed/removed/narrowed → `feat(authentication)!` with `BREAKING CHANGE:`.
