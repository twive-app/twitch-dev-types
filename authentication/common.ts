import type {AccessTokenScopes} from "./scopes";

/**
 * The endpoints of the Twitch authorization server (`https://id.twitch.tv/oauth2`).
 *
 * @see https://dev.twitch.tv/docs/authentication
 */
export enum OAuth2Endpoint {
    /**
     * Gets the user's authorization for your app and returns an authorization code, an access token or an ID token to
     * your redirect URI.
     *
     * @remarks Navigate the user to this endpoint in a web browser control.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
     */
    Authorize = "https://id.twitch.tv/oauth2/authorize",
    /**
     * Gets an access token, exchanges an authorization code or a device code for an access token, or refreshes an
     * access token.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
     */
    Token = "https://id.twitch.tv/oauth2/token",
    /**
     * Starts the Device Code Grant Flow and gets a device code and a user code.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#device-code-grant-flow
     */
    Device = "https://id.twitch.tv/oauth2/device",
    /**
     * Validates an access token and gets information about it, such as when it expires, its scopes and the user that
     * authorized it.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/authentication/validate-tokens
     */
    Validate = "https://id.twitch.tv/oauth2/validate",
    /**
     * Revokes an access token that your app no longer needs.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/authentication/revoke-tokens
     */
    Revoke = "https://id.twitch.tv/oauth2/revoke",
    /**
     * Gets the claims of the user that authorized an access token.
     *
     * @remarks You may call this endpoint only with an OAuth access token, not with an ID token.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#getting-claims-information-from-an-access-token
     */
    UserInfo = "https://id.twitch.tv/oauth2/userinfo",
    /**
     * Gets Twitch's public JSON Web Keys (JWK) that you use to validate the signature of an ID token.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#validating-an-id-token
     */
    Keys = "https://id.twitch.tv/oauth2/keys",
    /**
     * Gets Twitch's OpenID Connect configuration, including the supported claims, response types and URIs.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#discovering-supported-claims-and-authorization-uris
     */
    OpenIDConfiguration = "https://id.twitch.tv/oauth2/.well-known/openid-configuration",
}

/**
 * The OAuth 2.0 grant types that the *grant_type* parameter of a token request accepts.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 */
export enum OAuth2GrantType {
    /**
     * Exchanges an authorization code for a user access token (Authorization Code Grant Flow, PKCE-enhanced
     * Authorization Code Grant Flow and OIDC Authorization Code Grant Flow).
     */
    AuthorizationCode = "authorization_code",
    /**
     * Gets an app access token (Client Credentials Grant Flow).
     */
    ClientCredentials = "client_credentials",
    /**
     * Exchanges a device code for a user access token (Device Code Grant Flow).
     */
    DeviceCode = "urn:ietf:params:oauth:grant-type:device_code",
    /**
     * Exchanges a refresh token for a new user access token.
     */
    RefreshToken = "refresh_token",
}

/**
 * The response body that the Twitch authorization server returns when a request fails.
 *
 * @remarks For example, a token request in the Device Code Grant Flow returns the message `authorization_pending` until
 * the user completes the authorization.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#device-code-grant-flow
 * @see https://dev.twitch.tv/docs/authentication/validate-tokens#how-to-validate-a-token
 */
export interface OAuth2ErrorResponseBody {
    /**
     * A short description of the HTTP status code, for example `Bad Request`.
     *
     * @remarks Only included by some endpoints, for example when refreshing an access token fails.
     */
    error?: string;
    /**
     * The HTTP status code of the response.
     */
    status: number;
    /**
     * A message that describes the error, for example `invalid access token` or `Invalid refresh token`.
     */
    message: string;
}

/**
 * The parameters that every request to the token endpoint contains.
 *
 * @remarks Send the parameters x-www-form-urlencoded in the body of the POST request.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 */
export interface RESTBaseTokenRequestBody {
    /**
     * Your app's registered client ID.
     */
    client_id: string;
    /**
     * The type of grant you are requesting based on the OAuth 2.0 flow you are using.
     */
    grant_type: OAuth2GrantType;
}

/**
 * The fields that every successful response of the token endpoint contains.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 */
export interface RESTBaseTokenResponseBody {
    /**
     * The access token to use for Twitch API requests and EventSub subscriptions.
     */
    access_token: string;
    /**
     * The number of seconds until the access token expires.
     */
    expires_in: number;
    /**
     * The type of the token.
     *
     * @remarks Will generally be `bearer`.
     */
    token_type: string;
}

/**
 * The fields that every successful response of the token endpoint contains when it returns a user access token.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth
 * @see https://dev.twitch.tv/docs/authentication/refresh-tokens
 */
export interface RESTBaseUserTokenResponseBody extends RESTBaseTokenResponseBody {
    /**
     * The token to use to get a new access token when the access token expires.
     *
     * @remarks Store it safely together with the access token.
     */
    refresh_token: string;
    /**
     * The scopes that the user granted to the access token.
     */
    scope: AccessTokenScopes[];
}
