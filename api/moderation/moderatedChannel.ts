import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of channels that the user has moderator privileges in.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-moderated-channels
 */
export interface APIModeratedChannel {
    /**
     * An ID that uniquely identifies the channel this user can moderate.
     */
    broadcaster_id: string;
    /**
     * The channel’s login name.
     */
    broadcaster_login: string;
    /**
     * The channel’s display name.
     */
    broadcaster_name: string;
}

/**
 * The query parameters for the *Get Moderated Channels* endpoint.
 *
 * @remarks Gets a list of channels that the specified user has moderator privileges in.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-moderated-channels
 */
export interface RESTGetModeratedChannelsQueryParams extends RESTPaginationQueryParams {
    /**
     * A user's ID.
     *
     * @remarks Returns the list of channels that this user has moderator privileges in.
     * This ID must match the user ID in the user OAuth token.
     */
    user_id: string;
}

/**
 * The list of channels that the user has moderator privileges in.
 *
 * @remarks The list doesn't include the user's own channel or channels that are deleted or suspended.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-moderated-channels
 */
export interface RESTGetModeratedChannelsResponseBody extends RESTPaginatedResponseBody<APIModeratedChannel> {}
