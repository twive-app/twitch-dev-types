import type {OAuth2GrantType, RESTBaseTokenRequestBody, RESTBaseUserTokenResponseBody} from "./common";

/**
 * The request body for refreshing a user access token.
 *
 * @remarks Only user access tokens from the Authorization Code Grant Flow, the PKCE-enhanced Authorization Code Grant
 * Flow and the Device Code Grant Flow can be refreshed; app access tokens can't.
 * Refresh the token in one thread and distribute it, because a refresh token can be associated with at most 50 valid
 * access tokens.
 *
 * @see https://dev.twitch.tv/docs/authentication/refresh-tokens#how-to-use-a-refresh-token
 */
export interface RESTPostRefreshTokenRequestBody extends RESTBaseTokenRequestBody {
    /**
     * Your app's client secret.
     *
     * @remarks Not required if your app's client type is Public.
     */
    client_secret?: string;
    /**
     * Must be set to `refresh_token`.
     */
    grant_type: OAuth2GrantType.RefreshToken;
    /**
     * The refresh token issued to the client.
     *
     * @remarks You must URL encode the refresh token before posting the request.
     * If you don't, and the token contains restricted characters, the request may fail with "Invalid refresh token".
     */
    refresh_token: string;
}

/**
 * The new access token, refresh token and scopes that refreshing a user access token returns.
 *
 * @remarks Because refresh tokens may change, store the new refresh token to use the next time.
 * Refresh tokens of the Public client type expire after 30 days.
 *
 * @see https://dev.twitch.tv/docs/authentication/refresh-tokens#how-to-use-a-refresh-token
 */
export interface RESTPostRefreshTokenResponseBody extends RESTBaseUserTokenResponseBody {}
