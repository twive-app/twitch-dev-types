import type {RESTResponseBody} from "../common";

/**
 * The type of user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-users
 */
export enum APIUserType {
    /**
     * Twitch administrator
     */
    Admin = "admin",
    /**
     * A Twitch global moderator.
     */
    GlobalMod = "global_mod",
    /**
     * Twitch staff
     */
    Staff = "staff",
    /**
     * Normal user
     */
    Normal = ""
}

/**
 * The type of broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-users
 */
export enum APIBroadcasterType {
    /**
     * An affiliate broadcaster
     */
    Affiliate = "affiliate",
    /**
     * A partner broadcaster
     */
    Partner = "partner",
    /**
     * A normal broadcaster
     */
    Normal = ""
}

/**
 * An item in the list of users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-users
 */
export interface APIUser {
    /**
     * An ID that identifies the user.
     */
    id: string;
    /**
     * The user’s login name.
     */
    login: string;
    /**
     * The user’s display name.
     */
    display_name: string;
    /**
     * The type of user.
     */
    type: APIUserType;
    /**
     * The type of broadcaster.
     */
    broadcaster_type: APIBroadcasterType;
    /**
     * The user’s description of their channel.
     */
    description: string;
    /**
     * A URL to the user’s profile image.
     */
    profile_image_url: string;
    /**
     * A URL to the user’s offline image.
     */
    offline_image_url: string;
    /**
     * The number of times the user's channel has been viewed.
     *
     * @deprecated Any data in this field is not valid and should not be used.
     */
    view_count: number;
    /**
     * The user’s verified email address.
     *
     * @remarks The object includes this field only if the user access token includes the **user:read:email** scope.
     * If the request contains more than one user, only the user associated with the access token that provided consent
     * will include an email address — the email address for all other users will be empty.
     */
    email?: string;
    /**
     * The UTC date and time that the user’s account was created.
     *
     * @remarks The timestamp is in RFC3339 format.
     */
    created_at: string;
}

/**
 * The query parameters for the *Get Users* endpoint.
 *
 * @remarks Gets information about one or more users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-users
 */
export interface RESTGetUsersQueryParams {
    /**
     * The ID of the user to get.
     *
     * @remarks To specify more than one user, include the *id* parameter for each user to get.
     * For example, `id=1234&id=5678`.
     * The maximum number of IDs you may specify is 100.
     */
    id?: string;
    /**
     * The login name of the user to get.
     *
     * @remarks To specify more than one user, include the *login* parameter for each user to get.
     * For example, `login=foo&login=bar`.
     * The maximum number of login names you may specify is 100.
     */
    login?: string;
}

/**
 * The list of users.
 *
 * @remarks The list doesn't include deleted or suspended accounts.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-users
 */
export interface RESTGetUsersResponseBody extends RESTResponseBody<APIUser> {}

/**
 * The query parameters for the *Update User* endpoint.
 *
 * @remarks Updates the specified user's information.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#update-user
 */
export interface RESTPutUserQueryParams {
    /**
     * The string to update the channel's description to.
     *
     * @remarks The description is limited to a maximum of 300 characters.
     * Before it checks the length and saves the description, the API removes line breaks and replaces each `<` and `>`
     * with `&lt;` and `&gt;`.
     * To remove the description, specify this parameter but don't set its value (for example, `?description=`).
     */
    description?: string;
}

/**
 * A list contains the single user that you updated.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#update-user
 */
export interface RESTPutUserResponseBody extends RESTResponseBody<APIUser> {}
