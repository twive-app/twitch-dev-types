import type {RESTPaginatedResponseBody, APIPartialUser, RESTPaginationQueryParams} from "../common";

/**
 * The query parameters for the *Get Moderators* endpoint.
 *
 * @remarks Gets all users allowed to moderate the broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-moderators
 */
export interface RESTGetModeratorsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster whose list of moderators you want to get.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
    /**
     * A list of user IDs used to filter the results.
     *
     * @remarks To specify more than one ID, include this parameter for each moderator you want to get.
     * For example, `user_id=1234&user_id=5678`.
     * You may specify a maximum of 100 IDs.
     * The returned list includes only the users from the list who are moderators in the broadcaster's channel.
     * The list is in no particular order, and duplicate IDs are ignored.
     * If you specify this parameter, the *first* and *after* query parameters are ignored and the response's
     * `pagination` object is empty.
     */
    user_id?: string;
}

/**
 * The list of moderators.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-moderators
 */
export interface RESTGetModeratorsResponseBody extends RESTPaginatedResponseBody<APIPartialUser> {}

/**
 * The query parameters for the *Add Channel Moderator* endpoint.
 *
 * @remarks Adds a moderator to the broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-channel-moderator
 */
export interface RESTPostChannelModeratorQueryParams {
    /**
     * The ID of the broadcaster that owns the chat room.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
    /**
     * The ID of the user to add as a moderator in the broadcaster's chat room.
     */
    user_id: string;
}

/**
 * The query parameters for the *Remove Channel Moderator* endpoint.
 *
 * @remarks Removes a moderator from the broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-channel-moderator
 */
export interface RESTDeleteChannelModeratorQueryParams {
    /**
     * The ID of the broadcaster that owns the chat room.
     *
     * @remarks This ID must match the user ID in the access token, unless a moderator is removing themselves; in that
     * case, the ID in *user_id* must match the user ID in the access token.
     */
    broadcaster_id: string;
    /**
     * The ID of the user to remove as a moderator from the broadcaster's chat room.
     */
    user_id: string;
}
