import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of blocked users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-block-list
 */
export interface APIBlockedUser {
    /**
     * An ID that identifies the blocked user.
     */
    user_id: string;
    /**
     * The blocked user’s login name.
     */
    user_login: string;
    /**
     * The blocked user’s display name.
     */
    display_name: string;
}

/**
 * The query parameters for the *Get User Block List* endpoint.
 *
 * @remarks Gets the list of users that the broadcaster has blocked.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-block-list
 */
export interface RESTGetUserBlockListQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster whose list of blocked users you want to get.
     */
    broadcaster_id: string;
    /**
     * A list of user IDs used to filter the results.
     *
     * @remarks To specify more than one ID, include this parameter for each user you want to check.
     * For example, `user_id=1234&user_id=5678`.
     * You may specify a maximum of 100 IDs.
     * The returned list includes only those users that the broadcaster has blocked.
     * If you specify this parameter, the *first* and *after* query parameters are ignored, the response's `pagination`
     * object is empty, and the list is in no particular order.
     */
    user_id?: string;
}

/**
 * The list of blocked users.
 *
 * @remarks If the request doesn't specify *user_id*, the list is in descending order by when the user was blocked.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-block-list
 */
export interface RESTGetUserBlockListResponseBody extends RESTPaginatedResponseBody<APIBlockedUser> {}

/**
 * The location where the harassment took place that is causing the broadcaster to block the user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#block-user
 */
export enum RESTPutBlockUserSourceContextQueryParam {
    /**
     * The harassment took place in chat.
     */
    Chat = "chat",
    /**
     * The harassment took place in a whisper.
     */
    Whisper = "whisper",
}

/**
 * The reason that the broadcaster is blocking the user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#block-user
 */
export enum RESTPutBlockUserReasonQueryParam {
    /**
     * The user is blocked because of harassment.
     */
    Harassment = "harassment",
    /**
     * The user is blocked because of spam.
     */
    Spam = "spam",
    /**
     * The user is blocked for another reason.
     */
    Other = "other",
}

/**
 * The query parameters for the *Block User* endpoint.
 *
 * @remarks Blocks the specified user from interacting with or having contact with the broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#block-user
 */
export interface RESTPutBlockUserQueryParams {
    /**
     * The ID of the user to block.
     *
     * @remarks If the broadcaster has already blocked the user, the API replaces the existing block.
     */
    target_user_id: string;
    /**
     * The location where the harassment took place that is causing the broadcaster to block the user.
     */
    source_context?: RESTPutBlockUserSourceContextQueryParam;
    /**
     * The reason that the broadcaster is blocking the user.
     */
    reason?: RESTPutBlockUserReasonQueryParam;
}

/**
 * The query parameters for the *Unblock User* endpoint.
 *
 * @remarks Removes the user from the broadcaster's list of blocked users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#unblock-user
 */
export interface RESTDeleteBlockUserQueryParams {
    /**
     * The ID of the user to remove from the broadcaster's list of blocked users.
     *
     * @remarks The API ignores the request if the broadcaster hasn't blocked the user.
     */
    target_user_id: string;
}
