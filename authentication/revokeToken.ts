/**
 * The request body for revoking an access token that your app no longer needs.
 *
 * @remarks Send the parameters x-www-form-urlencoded in the body of the POST request.
 * If the revocation succeeds, the request returns HTTP status code 200 OK with no body.
 * Works for user and app access tokens.
 *
 * @see https://dev.twitch.tv/docs/authentication/revoke-tokens
 */
export interface RESTPostRevokeTokenRequestBody {
    /**
     * Your app's client ID.
     */
    client_id: string;
    /**
     * The access token to revoke.
     */
    token: string;
}
