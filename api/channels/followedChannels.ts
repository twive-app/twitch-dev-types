import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of broadcasters that the user follows.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-followed-channels
 */
export interface APIFollowedChannel {
    /**
     * An ID that uniquely identifies the broadcaster that this user is following.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s login name.
     */
    broadcaster_login: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;
    /**
     * The UTC timestamp when the user started following the broadcaster.
     */
    followed_at: string;
}

/**
 * The query parameters for the *Get Followed Channels* endpoint.
 *
 * @remarks Gets a list of broadcasters that the specified user follows.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-followed-channels
 */
export interface RESTGetFollowedChannelsQueryParams extends RESTPaginationQueryParams {
    /**
     * A user's ID.
     *
     * @remarks Returns the list of broadcasters that this user follows.
     * This ID must match the user ID in the user OAuth token.
     */
    user_id: string;
    /**
     * A broadcaster's ID.
     *
     * @remarks Use this parameter to see whether the user follows this broadcaster.
     * If specified, the response contains this broadcaster if the user follows them.
     * If not specified, the response contains all broadcasters that the user follows.
     */
    broadcaster_id?: string;
}

/**
 * The list of broadcasters that the user follows.
 *
 * @remarks The list is in descending order by `followed_at` (with the most recently followed broadcaster first).
 * The list is empty if the user doesn't follow anyone.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-followed-channels
 */
export interface RESTGetFollowedChannelsResponseBody extends RESTPaginatedResponseBody<APIFollowedChannel> {
    /**
     * The total number of broadcasters that the user follows.
     *
     * @remarks As someone pages through the list, the number may change as the user follows or unfollows broadcasters.
     */
    total: number;
}
