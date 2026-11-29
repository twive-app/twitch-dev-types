import type {RESTPaginatedResponseBody, APIPartialUser, RESTPaginationQueryParams} from "../common";

/**
 * The query parameters for the *Get VIPs* endpoint.
 *
 * @remarks Gets a list of the broadcaster's VIPs.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-vips
 */
export interface RESTGetVIPsQueryParams extends RESTPaginationQueryParams {
    /**
     * Filters the list for specific VIPs.
     *
     * @remarks To specify more than one user, include the *user_id* parameter for each user to get.
     * For example, `&user_id=1234&user_id=5678`.
     * The maximum number of IDs that you may specify is 100.
     * Ignores the ID of those users in the list that aren't VIPs.
     */
    user_id?: string;
    /**
     * The ID of the broadcaster whose list of VIPs you want to get.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
}

/**
 * The list of VIPs.
 *
 * @remarks The list is empty if the broadcaster doesn't have VIP users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-vips
 */
export interface RESTGetVIPsResponseBody extends RESTPaginatedResponseBody<APIPartialUser> {}

/**
 * The query parameters for the *Add Channel VIP* endpoint.
 *
 * @remarks Adds the specified user as a VIP in the broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-channel-vip
 */
export interface RESTPostChannelVIPQueryParams {
    /**
     * The ID of the user to give VIP status to.
     */
    user_id: string;
    /**
     * The ID of the broadcaster that's adding the user as a VIP.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
}

/**
 * The query parameters for the *Remove Channel VIP* endpoint.
 *
 * @remarks Removes the specified user as a VIP in the broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-channel-vip
 */
export interface RESTDeleteChannelVIPQueryParams {
    /**
     * The ID of the user to remove VIP status from.
     */
    user_id: string;
    /**
     * The ID of the broadcaster who owns the channel where the user has VIP status.
     */
    broadcaster_id: string;
}
