import type {
    OAuth2GrantType,
    RESTBaseTokenRequestBody,
    RESTBaseTokenResponseBody,
    RESTBaseUserTokenResponseBody,
} from "./common";

/**
 * The request body for getting an app access token with the Client Credentials Grant Flow.
 *
 * @remarks This flow is meant only for server-to-server API requests that use an app access token.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#client-credentials-grant-flow
 */
export interface RESTPostClientCredentialsGrantFlowTokenRequestBody extends RESTBaseTokenRequestBody {
    /**
     * Your app's registered client secret.
     */
    client_secret: string;
    /**
     * Must be set to `client_credentials`.
     */
    grant_type: OAuth2GrantType.ClientCredentials;
}

/**
 * The app access token that the Client Credentials Grant Flow returns.
 *
 * @remarks App access tokens can't be refreshed.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#client-credentials-grant-flow
 */
export interface RESTPostClientCredentialsGrantFlowTokenResponseBody extends RESTBaseTokenResponseBody {}

/**
 * The request body for exchanging an authorization code for a user access token with the Authorization Code Grant Flow.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#use-the-authorization-code-to-get-a-token
 */
export interface RESTPostAuthorizationCodeGrantFlowTokenRequestBody extends RESTBaseTokenRequestBody {
    /**
     * Your app's registered client secret.
     */
    client_secret: string;
    /**
     * The code that the `/authorize` response returned in the *code* query parameter.
     */
    code: string;
    /**
     * Must be set to `authorization_code`.
     */
    grant_type: OAuth2GrantType.AuthorizationCode;
    /**
     * Your app's registered redirect URI.
     */
    redirect_uri: string;
}

/**
 * The user access token and refresh token that the Authorization Code Grant Flow returns.
 *
 * @remarks When the access token expires, use the refresh token to get a new access token.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#use-the-authorization-code-to-get-a-token
 */
export interface RESTPostAuthorizationCodeGrantFlowTokenResponseBody extends RESTBaseUserTokenResponseBody {}

/**
 * The request body for exchanging an authorization code for a user access token with the PKCE-enhanced Authorization
 * Code Grant Flow.
 *
 * @remarks The authorization code expires after 10 minutes.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#use-the-authorization-code-to-get-a-token-pkce
 */
export interface RESTPostPKCEAuthorizationCodeGrantFlowTokenRequestBody extends RESTBaseTokenRequestBody {
    /**
     * Your app's registered client secret.
     *
     * @remarks Only for apps with the Confidential client type.
     * **Do not include this** if your app's client type is Public.
     */
    client_secret?: string;
    /**
     * The code that the `/authorize` response returned in the *code* query parameter.
     */
    code: string;
    /**
     * The code verifier that you created the code challenge from.
     *
     * @remarks A cryptographically random string, 43 to 128 characters long, that uses only the characters A-Z, a-z,
     * 0-9, - (dash), . (period), _ (underscore), or ~ (tilde).
     */
    code_verifier: string;
    /**
     * Must be set to `authorization_code`.
     */
    grant_type: OAuth2GrantType.AuthorizationCode;
    /**
     * Your app's registered redirect URI.
     */
    redirect_uri: string;
}

/**
 * The user access token and refresh token that the PKCE-enhanced Authorization Code Grant Flow returns.
 *
 * @remarks When the access token expires, use the refresh token to get a new access token.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#use-the-authorization-code-to-get-a-token-pkce
 */
export interface RESTPostPKCEAuthorizationCodeGrantFlowTokenResponseBody extends RESTBaseUserTokenResponseBody {}

/**
 * The request body for exchanging an authorization code for a user access token and an ID token with the OIDC
 * Authorization Code Grant Flow.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#use-the-authorization-code-to-get-a-token
 */
export interface RESTPostOIDCAuthorizationCodeGrantFlowTokenRequestBody
    extends RESTPostAuthorizationCodeGrantFlowTokenRequestBody {}

/**
 * The user access token, refresh token and ID token that the OIDC Authorization Code Grant Flow returns.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#use-the-authorization-code-to-get-a-token
 */
export interface RESTPostOIDCAuthorizationCodeGrantFlowTokenResponseBody extends RESTBaseUserTokenResponseBody {
    /**
     * The ID token, a JSON Web Token (JWT) that contains the claims of the user.
     *
     * @remarks See {@link OAuth2IdTokenPayload} for the claims in its payload.
     */
    id_token: string;
}
