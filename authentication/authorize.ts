/**
 * The types of tokens that an authorization request can return, set in the *response_type* query parameter.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#oidc-implicit-grant-flow
 */
export enum OAuth2AuthorizeResponseType {
    /**
     * Returns an authorization code (Authorization Code Grant Flow, PKCE-enhanced Authorization Code Grant Flow and
     * OIDC Authorization Code Grant Flow).
     */
    Code = "code",
    /**
     * Returns an authorization code and an ID token.
     *
     * @remarks Listed in the *response_types_supported* field of Twitch's OIDC configuration.
     */
    CodeIdToken = "code id_token",
    /**
     * Returns only an ID token (OIDC Implicit Grant Flow).
     *
     * @remarks You might use this option if you have a valid access token and just want to include information about
     * the authorizing user in the ID token.
     */
    IdToken = "id_token",
    /**
     * Returns an access token (Implicit Grant Flow).
     */
    Token = "token",
    /**
     * Returns an access token and an ID token (OIDC Implicit Grant Flow).
     *
     * @remarks You must URL encode the type (for example, `token+id_token`).
     */
    TokenIdToken = "token id_token",
}

/**
 * The methods that the *code_challenge_method* query parameter accepts.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#get-the-user-to-authorize-your-app-pkce
 */
export enum OAuth2CodeChallengeMethod {
    /**
     * The code challenge is the base64url encoding (without padding) of the SHA-256 hash of the code verifier.
     */
    S256 = "S256",
}

/**
 * The query parameters of an authorization request.
 *
 * @remarks Navigate the user to `https://id.twitch.tv/oauth2/authorize` with these parameters, for example with an HTML
 * hyperlink.
 * Used by the Implicit Grant Flow, the Authorization Code Grant Flow, the PKCE-enhanced Authorization Code Grant Flow,
 * the OIDC Implicit Grant Flow and the OIDC Authorization Code Grant Flow.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#implicit-grant-flow
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#get-the-user-to-authorize-your-app-pkce
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#get-the-user-to-authorize-your-app
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#oidc-implicit-grant-flow
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#oidc-authorization-code-grant-flow
 */
export interface OAuth2AuthorizeQueryParams {
    /**
     * A string-encoded JSON object that specifies the claims to include in the ID token.
     *
     * @remarks Only used by the OIDC flows.
     * See {@link OAuth2AuthorizeClaims} for the structure of the object.
     */
    claims?: string;
    /**
     * Your app's registered client ID.
     */
    client_id: string;
    /**
     * The code challenge that you created from your code verifier.
     *
     * @remarks Required for the PKCE-enhanced Authorization Code Grant Flow.
     * This must be the base64url encoding of the SHA-256 hash of your generated code verifier.
     */
    code_challenge?: string;
    /**
     * The method that you used to create the code challenge.
     *
     * @remarks Required for the PKCE-enhanced Authorization Code Grant Flow.
     * Must be set to `S256`.
     */
    code_challenge_method?: OAuth2CodeChallengeMethod;
    /**
     * Set to **true** to force the user to re-authorize your app's access to their resources.
     *
     * @remarks The default is **false**.
     */
    force_verify?: boolean;
    /**
     * A string that helps prevent Cross-Site Request Forgery (CSRF) attacks.
     *
     * @remarks Only used by the OIDC flows.
     * Although optional, you are *strongly encouraged* to pass a nonce string.
     * The server returns this string to you in the ID token's list of claims.
     * If this string doesn't match the nonce string that you passed, ignore the response.
     * The nonce string should be randomly generated and unique for each OAuth request.
     */
    nonce?: string;
    /**
     * Your app's registered redirect URI.
     *
     * @remarks The access token, authorization code or ID token is sent to this URI.
     */
    redirect_uri: string;
    /**
     * The type of token that the request returns.
     *
     * @remarks Must be set to `token` for the Implicit Grant Flow, to `code` for the (PKCE-enhanced or OIDC)
     * Authorization Code Grant Flow and to `token id_token` or `id_token` for the OIDC Implicit Grant Flow.
     */
    response_type: OAuth2AuthorizeResponseType;
    /**
     * A space-delimited list of scopes.
     *
     * @remarks The APIs that you're calling identify the scopes you must list.
     * You must URL encode the list.
     * The OIDC flows must include the `openid` scope.
     */
    scope: string;
    /**
     * A string that helps prevent Cross-Site Request Forgery (CSRF) attacks.
     *
     * @remarks Although optional, you are *strongly encouraged* to pass a state string.
     * The server returns this string to you in your redirect URI.
     * If this string doesn't match the state string that you passed, ignore the response.
     * The state string should be randomly generated and unique for each OAuth request.
     */
    state?: string;
}

/**
 * The parameters that every successful authorization redirect contains.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 */
export interface OAuth2BaseAuthorizeSuccessParams {
    /**
     * A space-delimited list of the scopes that the user granted.
     */
    scope: string;
    /**
     * The state string that you passed in the authorization request.
     */
    state?: string;
}

/**
 * The query parameters that the server sends to your redirect URI if the user authorized your app in an Authorization
 * Code Grant Flow.
 *
 * @remarks Used by the Authorization Code Grant Flow, the PKCE-enhanced Authorization Code Grant Flow and the OIDC
 * Authorization Code Grant Flow.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#get-the-user-to-authorize-your-app
 */
export interface OAuth2AuthorizeCodeSuccessParams extends OAuth2BaseAuthorizeSuccessParams {
    /**
     * The authorization code that you exchange for an access token.
     *
     * @remarks The authorization code expires after 10 minutes.
     */
    code: string;
}

/**
 * The parameters that the server sends in the fragment portion of your redirect URI if the user authorized your app in
 * an Implicit Grant Flow.
 *
 * @remarks Used by the Implicit Grant Flow and the OIDC Implicit Grant Flow.
 * In JavaScript, you can access the fragment using `document.location.hash`.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#implicit-grant-flow
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#oidc-implicit-grant-flow
 */
export interface OAuth2AuthorizeTokenSuccessParams extends OAuth2BaseAuthorizeSuccessParams {
    /**
     * The access token to use for Twitch API requests and EventSub subscriptions.
     */
    access_token: string;
    /**
     * The ID token, a JSON Web Token (JWT) that contains the claims of the user.
     *
     * @remarks Only included if *response_type* includes `id_token`.
     * See {@link OAuth2IdTokenPayload} for the claims in its payload.
     */
    id_token?: string;
    /**
     * The type of the token.
     *
     * @remarks Will generally be `bearer`.
     */
    token_type: string;
}

/**
 * The parameters that the server sends to your redirect URI if the user authorized your app.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 */
export type OAuth2AuthorizeSuccessParams = OAuth2AuthorizeCodeSuccessParams|OAuth2AuthorizeTokenSuccessParams;

/**
 * The query parameters that the server sends to your redirect URI if the user didn't authorize your app.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 */
export interface OAuth2AuthorizeErrorParams {
    /**
     * The error code, for example `access_denied`.
     */
    error: string;
    /**
     * A description of the error.
     */
    error_description: string;
    /**
     * The state string that you passed in the authorization request.
     */
    state?: string;
}
