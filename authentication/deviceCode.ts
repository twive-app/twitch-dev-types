import type {
    OAuth2GrantType,
    RESTBaseTokenRequestBody,
    RESTBaseUserTokenResponseBody,
} from "./common";

/**
 * The request body for starting the Device Code Grant Flow.
 *
 * @remarks This flow is meant for apps on a client with limited input capabilities, such as set-top boxes or video
 * games.
 * It works for the Public and the Confidential client type.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#starting-the-dcf-flow-for-your-user
 */
export interface RESTPostDeviceCodeRequestBody {
    /**
     * Your app's registered client ID.
     */
    client_id: string;
    /**
     * A space-delimited list of scopes.
     *
     * @remarks The APIs that you're calling identify the scopes you must list.
     * You must URL encode the list.
     */
    scopes: string;
}

/**
 * The device code and user code that starting the Device Code Grant Flow returns.
 *
 * @remarks Show the user the *verification_uri*, where they authorize your app.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#starting-the-dcf-flow-for-your-user
 */
export interface RESTPostDeviceCodeResponseBody {
    /**
     * The identifier for a given user.
     *
     * @remarks Exchange it for an access token once the user authorized your app.
     * The device code is one time use only.
     */
    device_code: string;
    /**
     * Time until the code is no longer valid.
     *
     * @remarks In seconds.
     */
    expires_in: number;
    /**
     * Time until another valid code can be requested.
     *
     * @remarks In seconds.
     */
    interval: number;
    /**
     * The code that the user will use to authenticate.
     */
    user_code: string;
    /**
     * The address you will send users to, to authenticate.
     */
    verification_uri: string;
}

/**
 * The request body for exchanging a device code for a user access token with the Device Code Grant Flow.
 *
 * @remarks Until the user completes the authorization, the request fails with the message `authorization_pending`.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#device-code-grant-flow
 */
export interface RESTPostDeviceCodeGrantFlowTokenRequestBody extends RESTBaseTokenRequestBody {
    /**
     * The code that will authenticate the user.
     *
     * @remarks The *device_code* that starting the Device Code Grant Flow returned.
     */
    device_code: string;
    /**
     * Must be set to `urn:ietf:params:oauth:grant-type:device_code`.
     */
    grant_type: OAuth2GrantType.DeviceCode;
    /**
     * A space-delimited list of scopes.
     *
     * @remarks The APIs that you're calling identify the scopes you must list.
     * You must URL encode the list.
     */
    scopes: string;
}

/**
 * The user access token and refresh token that the Device Code Grant Flow returns.
 *
 * @remarks The refresh token is for one time use only and becomes invalid once it is exchanged.
 * For the Public client type, an unused refresh token expires after 30 days.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#device-code-grant-flow
 */
export interface RESTPostDeviceCodeGrantFlowTokenResponseBody extends RESTBaseUserTokenResponseBody {}
