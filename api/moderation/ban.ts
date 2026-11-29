import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of users that were banned or put in a timeout.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-banned-users
 */
export interface APIBannedUser {
    /**
     * The ID of the banned user.
     */
    user_id: string;
    /**
     * The banned user’s login name.
     */
    user_login: string;
    /**
     * The banned user’s display name.
     */
    user_name: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the timeout expires, or an empty string if the user is
     * permanently banned.
     */
    expires_at: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the user was banned.
     */
    created_at: string;
    /**
     * The reason the user was banned or put in a timeout if the moderator provided one.
     */
    reason: string;
    /**
     * The ID of the moderator that banned the user or put them in a timeout.
     */
    moderator_id: string;
    /**
     * The moderator’s login name.
     */
    moderator_login: string;
    /**
     * The moderator’s display name.
     */
    moderator_name: string;
}

/**
 * The query parameters for the *Get Banned Users* endpoint.
 *
 * @remarks Gets all users that the broadcaster banned or put in a timeout.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-banned-users
 */
export interface RESTGetBannedUsersQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster whose list of banned users you want to get.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
    /**
     * A list of user IDs used to filter the results.
     *
     * @remarks To specify more than one ID, include this parameter for each user you want to get.
     * For example, `user_id=1234&user_id=5678`.
     * You may specify a maximum of 100 IDs.
     * The returned list includes only those users that were banned or put in a timeout.
     * If you specify this parameter, the *first* and *after* query parameters are ignored and the response's
     * `pagination` object is empty.
     */
    user_id?: string;
}

/**
 * The list of users that were banned or put in a timeout.
 *
 * @remarks The users in each page are in lexicographical order of user ID.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-banned-users
 */
export interface RESTGetBannedUsersResponseBody extends RESTPaginatedResponseBody<APIBannedUser> {}

/**
 * User you successfully banned or put in a timeout.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#ban-user
 */
export interface APICreatedBan {
    /**
     * The broadcaster whose chat room the user was banned from chatting in.
     */
    broadcaster_id: string;
    /**
     * The moderator that banned or put the user in the timeout.
     */
    moderator_id: string;
    /**
     * The user that was banned or put in a timeout.
     */
    user_id: string;
    /**
     * The UTC date and time (in RFC3339 format) that the ban or timeout was placed.
     */
    created_at: string;
    /**
     * The UTC date and time (in RFC3339 format) that the timeout will end.
     *
     * @remarks Is **null** if the user was banned instead of being put in a timeout.
     */
    end_time: string|null;
}

/**
 * The query parameters for the *Ban User* endpoint.
 *
 * @remarks Bans a user from participating in the specified broadcaster's chat room or puts them in a timeout.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#ban-user
 */
export interface RESTPostBanUserQueryParams {
    /**
     * The ID of the broadcaster whose chat room the user is being banned from.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * Identifies the user and type of ban.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#ban-user
 */
export interface RESTPostBanUserRequestBodyData {
    /**
     * The ID of the user to ban or put in a timeout.
     */
    user_id: string;
    /**
     * To ban a user indefinitely, don't include this field or set it to 0.
     *
     * @remarks To put a user in a timeout, include this field and specify the timeout period, in seconds.
     * The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).
     * To end a user's timeout early, set this field to 1, or use the {@link
     * https://dev.twitch.tv/docs/api/reference/moderation#unban-user Unban user} endpoint.
     */
    duration?: number;
    /**
     * The reason they're banning the user or putting them in a timeout.
     *
     * @remarks The text is user defined and is limited to a maximum of 500 characters.
     */
    reason?: string;
}

/**
 * The request body for the *Ban User* endpoint.
 *
 * @remarks Bans a user from participating in the specified broadcaster's chat room or puts them in a timeout.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#ban-user
 */
export interface RESTPostBanUserRequestBody {
    /**
     * Identifies the user and type of ban.
     */
    data: RESTPostBanUserRequestBodyData;
}

/**
 * A list that contains the user you successfully banned or put in a timeout.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#ban-user
 */
export interface RESTPostBanUserResponseBody extends RESTResponseBody<APICreatedBan> {}

/**
 * The query parameters for the *Unban User* endpoint.
 *
 * @remarks Removes the ban or timeout that was placed on the specified user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#unban-user
 */
export interface RESTDeleteUnbanUserQueryParams {
    /**
     * The ID of the broadcaster whose chat room the user is banned from chatting in.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the user to remove the ban or timeout from.
     */
    user_id: string;
}

/**
 * Status of the request.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-unban-requests
 */
export enum APIUnbanRequestStatus {
    /**
     * The unban request wasn't resolved yet.
     */
    Pending = "pending",
    /**
     * The broadcaster or a moderator approved the unban request.
     */
    Approved = "approved",
    /**
     * The broadcaster or a moderator denied the unban request.
     */
    Denied = "denied",
    /**
     * The user acknowledged the resolution of the unban request.
     */
    Acknowledged = "acknowledged",
    /**
     * The user canceled the unban request.
     */
    Canceled = "canceled"
}

/**
 * Information about the channel's unban requests.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-unban-requests
 */
export interface APIUnbanRequest {
    /**
     * Unban request ID.
     */
    id: string;
    /**
     * User ID of broadcaster whose channel is receiving the unban request.
     */
    broadcaster_id: string;
    /**
     * The broadcaster's display name.
     */
    broadcaster_name: string;
    /**
     * The broadcaster's login name.
     */
    broadcaster_login: string;
    /**
     * User ID of moderator who approved/denied the request.
     */
    moderator_id: string|null;
    /**
     * The moderator's login name.
     */
    moderator_login: string|null;
    /**
     * The moderator's display name.
     */
    moderator_name: string|null;
    /**
     * User ID of the requestor who is asking for an unban.
     */
    user_id: string;
    /**
     * The user's login name.
     */
    user_login: string;
    /**
     * The user's display name.
     */
    user_name: string;
    /**
     * Text of the request from the requesting user.
     */
    text: string;
    /**
     * Status of the request.
     */
    status: APIUnbanRequestStatus;
    /**
     * Timestamp of when the unban request was created.
     */
    created_at: string;
    /**
     * Timestamp of when moderator/broadcaster approved or denied the request.
     */
    resolved_at: string|null;
    /**
     * Text input by the resolver (moderator) of the unban request.
     */
    resolution_text: string|null;
}

/**
 * The query parameters for the *Get Unban Requests* endpoint.
 *
 * @remarks Gets a list of unban requests for a broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-unban-requests
 */
export interface RESTGetUnbanRequestsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster whose channel is receiving unban requests.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's unban requests.
     *
     * @remarks This ID must match the user ID in the user access token.
     * To get your own unban requests, set this parameter and *user_id* to your user ID; the *moderator_id*,
     * `moderator_login` and `moderator_name` fields in the response are then **null**.
     */
    moderator_id: string;
    /**
     * Filter by a status.
     *
     * @remarks The value is case-insensitive.
     */
    status: APIUnbanRequestStatus;
    /**
     * The ID used to filter what unban requests are returned.
     */
    user_id?: string;
}

/**
 * A list that contains information about the channel's unban requests.
 *
 * @remarks The list is empty if the user in *moderator_id* doesn't have permission to view the broadcaster's unban
 * requests.
 * Requests from users whose accounts are deleted or suspended aren't included, so a page may contain fewer than *first*
 * items.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-unban-requests
 */
export interface RESTGetUnbanRequestsResponseBody extends RESTPaginatedResponseBody<APIUnbanRequest> {}

/**
 * Resolution status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#resolve-unban-requests
 */
export enum RESTPatchUnbanRequestStatusQueryParam {
    /**
     * Approves the unban request.
     */
    Approved = "approved",
    /**
     * Denies the unban request.
     */
    Denied = "denied",
}

/**
 * The query parameters for the *Resolve Unban Requests* endpoint.
 *
 * @remarks Resolves an unban request by approving or denying it.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#resolve-unban-requests
 */
export interface RESTPatchUnbanRequestsQueryParams {
    /**
     * The ID of the broadcaster whose channel is approving or denying the unban request.
     *
     * @remarks The request is identified by *unban_request_id* alone; the response's `broadcaster_id` echoes this ID,
     * and `broadcaster_login` and `broadcaster_name` are empty strings if it isn't the request's broadcaster.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's unban requests.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the Unban Request to resolve.
     */
    unban_request_id: string;
    /**
     * Resolution status.
     */
    status: RESTPatchUnbanRequestStatusQueryParam;
    /**
     * Message supplied by the unban request resolver.
     *
     * @remarks The message is limited to a maximum of 500 characters.
     */
    resolution_text?: string;
}

/**
 * The response body of the *Resolve Unban Requests* endpoint.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#resolve-unban-requests
 */
export interface RESTPatchUnbanRequestsResponseBody extends RESTResponseBody<APIUnbanRequest> {}
