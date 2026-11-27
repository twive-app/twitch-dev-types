import type {AccessTokenScopes} from "./scopes";

/**
 * Information about a valid access token.
 *
 * @remarks Send the access token in the `Authorization` header (`OAuth <token>` or `Bearer <token>`).
 * Apps that maintain an OAuth session must validate the token when they start and on an hourly basis thereafter.
 * If the token is not valid, the request returns HTTP status code 401.
 *
 * @see https://dev.twitch.tv/docs/authentication/validate-tokens#how-to-validate-a-token
 */
export interface RESTGetValidateTokenResponseBody {
    /**
     * The client ID associated with the access token.
     */
    client_id: string;
    /**
     * The lowercase username for the user associated with the access token.
     *
     * @remarks If the access token is an app access token, this field will be **null**.
     */
    login: string|null;
    /**
     * A list of scopes granted to the access token.
     *
     * @remarks Is **null** if the access token is an app access token.
     */
    scopes: AccessTokenScopes[]|null;
    /**
     * The user ID associated with the access token.
     *
     * @remarks If the access token is an app access token, this field will be **null**.
     */
    user_id: string|null;
    /**
     * The amount of seconds from now in which the token will expire.
     */
    expires_in: number;
}
