import type {RESTResponseBody} from "../common";

/**
 * An item in the list of users and their authorized scopes.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-authorization-by-user
 */
export interface APIUserAuthorization {
    /**
     * The user’s ID.
     */
    user_id: string;
    /**
     * The user’s display name.
     */
    user_name: string;
    /**
     * The user’s login name.
     */
    user_login: string;
    /**
     * An array of all the scopes the user has granted to the client ID.
     */
    scopes: string[];
    /**
     * A Boolean value that indicates whether the specified user has authorized this application.
     */
    has_authorized: boolean;
}

/**
 * The query parameters for the *Get Authorization By User* endpoint.
 *
 * @remarks Gets the authorization scopes that the specified user has granted the application.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-authorization-by-user
 */
export interface RESTGetAuthorizationByUserQueryParams {
    /**
     * The ID of the user(s) you want to check authorization for.
     *
     * @remarks To specify more than one user, include the user_id parameter for each user to get.
     * For example, `user_id=1234&user_id=5678`.
     * The maximum number of IDs you may specify is 10.
     */
    user_id: string;
}

/**
 * List of users and their authorized scopes.
 *
 * @remarks The list is in the same order as the *user_id* query parameters and doesn't include IDs that don't match a
 * user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-authorization-by-user
 */
export interface RESTGetAuthorizationByUserResponseBody extends RESTResponseBody<APIUserAuthorization> {}
