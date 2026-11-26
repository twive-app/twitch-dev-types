import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of users that follow the specified broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-followers
 */
export interface APIChannelFollower {
    /**
     * The UTC timestamp when the user started following the broadcaster.
     */
    followed_at: string;
    /**
     * An ID that uniquely identifies the user that’s following the broadcaster.
     */
    user_id: string;
    /**
     * The user’s login name.
     */
    user_login: string;
    /**
     * The user’s display name.
     */
    user_name: string;
}

/**
 * The query parameters for the *Get Channel Followers* endpoint.
 *
 * @remarks Gets a list of users that follow the specified broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-followers
 */
export interface RESTGetChannelFollowersQueryParams extends RESTPaginationQueryParams {
    /**
     * A user's ID.
     *
     * @remarks Use this parameter to see whether the user follows this broadcaster.
     * If specified, the response contains this user if they follow the broadcaster.
     * If not specified, the response contains all users that follow the broadcaster.
     * Using this parameter requires both a user access token with the **moderator:read:followers** scope and the user
     * ID in the access token match the broadcaster_id or be the user ID for a moderator of the specified broadcaster.
     */
    user_id?: string;
    /**
     * The broadcaster's ID.
     *
     * @remarks Returns the list of users that follow this broadcaster.
     */
    broadcaster_id: string;
}

/**
 * The list of users that follow the specified broadcaster.
 *
 * @remarks The list is in descending order by `followed_at` (with the most recent follower first).
 * The list is empty if nobody follows the broadcaster, the specified *user_id* isn't in the follower list, the user
 * access token is missing the **moderator:read:followers** scope, or the user isn't the broadcaster or moderator for
 * the channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-followers
 */
export interface RESTGetChannelFollowersResponseBody extends RESTPaginatedResponseBody<APIChannelFollower> {
    /**
     * The total number of users that follow this broadcaster.
     *
     * @remarks As someone pages through the list, the number of users may change as users follow or unfollow the
     * broadcaster.
     */
    total: number;
}
