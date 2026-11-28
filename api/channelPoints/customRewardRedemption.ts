import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * The state of the redemption.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward-redemption
 */
export enum APICustomRewardRedemptionStatus {
    /**
     * The redemption was canceled and the user's Channel Points were refunded.
     */
    Canceled = "CANCELED",
    /**
     * The redemption was fulfilled.
     */
    Fulfilled = "FULFILLED",
    /**
     * The redemption is in the request queue and wasn't fulfilled or canceled yet.
     */
    Unfulfilled = "UNFULFILLED"
}

/**
 * The reward that the user redeemed.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward-redemption
 */
export interface APICustomRewardRedemptionReward {
    /**
     * The ID that uniquely identifies the redeemed reward.
     */
    id: string;
    /**
     * The reward’s title.
     */
    title: string;
    /**
     * The prompt displayed to the viewer if user input is required.
     */
    prompt: string;
    /**
     * The reward’s cost, in Channel Points.
     */
    cost: number;
}

/**
 * An item in the list of redemptions for the specified reward.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward-redemption
 */
export interface APICustomRewardRedemption {
    /**
     * The ID that uniquely identifies the broadcaster.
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
     * The ID that uniquely identifies this redemption.
     */
    id: string;
    /**
     * The user’s login name.
     */
    user_login: string;
    /**
     * The ID that uniquely identifies the user that redeemed the reward.
     */
    user_id: string;
    /**
     * The user’s display name.
     */
    user_name: string;
    /**
     * The text the user entered at the prompt when they redeemed the reward; otherwise,
     * an empty string if user input was not required.
     */
    user_input: string;
    /**
     * The state of the redemption.
     */
    status: APICustomRewardRedemptionStatus;
    /**
     * The date and time of when the reward was redeemed, in RFC3339 format.
     */
    redeemed_at: string;
    /**
     * The reward that the user redeemed.
     */
    reward: APICustomRewardRedemptionReward;
}

/**
 * The order to sort redemptions by.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward-redemption
 */
export enum RESTGetCustomRewardRedemptionSortQueryParam {
    /**
     * The oldest redemptions first.
     */
    Oldest = "OLDEST",
    /**
     * The newest redemptions first.
     */
    Newest = "NEWEST",
}

/**
 * The query parameters for the *Get Custom Reward Redemption* endpoint.
 *
 * @remarks Gets a list of redemptions for the specified custom reward.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward-redemption
 */
export interface RESTGetCustomRewardRedemptionQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster that owns the custom reward.
     *
     * @remarks This ID must match the user ID found in the user OAuth token.
     */
    broadcaster_id: string;
    /**
     * The ID that identifies the custom reward whose redemptions you want to get.
     */
    reward_id: string;
    /**
     * The status of the redemptions to return.
     *
     * @remarks The possible values are case-sensitive.
     * This parameter is required if you don't specify the *id* query parameter; if you specify *id*, it's ignored.
     */
    status?: APICustomRewardRedemptionStatus;
    /**
     * A list of IDs to filter the redemptions by.
     *
     * @remarks To specify more than one ID, include this parameter for each redemption you want to get.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 50 IDs.
     * Duplicate IDs are ignored.
     * The response contains only the IDs that were found.
     * If none of the IDs were found, the response is 404 Not Found.
     * If you specify *id*, the *status*, *sort*, *first*, and *after* query parameters don't apply: the response
     * contains the redemptions regardless of their status, and it doesn't include the `pagination` object.
     */
    id?: string;
    /**
     * The order to sort redemptions by.
     *
     * @remarks The possible values are case-sensitive.
     * The default is OLDEST.
     */
    sort?: RESTGetCustomRewardRedemptionSortQueryParam;
}

/**
 * The list of redemptions for the specified reward.
 *
 * @remarks The list is empty if there are no redemptions that match the redemption criteria.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward-redemption
 */
export interface RESTGetCustomRewardRedemptionResponseBody extends RESTPaginatedResponseBody<APICustomRewardRedemption> {}

/**
 * The query parameters for the *Update Redemption Status* endpoint.
 *
 * @remarks Updates a redemption's status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-redemption-status
 */
export interface RESTPatchRedemptionStatusQueryParams {
    /**
     * A list of IDs that identify the redemptions to update.
     *
     * @remarks To specify more than one ID, include this parameter for each redemption you want to update.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 50 IDs.
     */
    id: string;
    /**
     * The ID of the broadcaster that's updating the redemption.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
    /**
     * The ID that identifies the reward that's been redeemed.
     */
    reward_id: string;
}

/**
 * The request body for the *Update Redemption Status* endpoint.
 *
 * @remarks Updates a redemption's status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-redemption-status
 */
export interface RESTPatchRedemptionStatusRequestBody {
    /**
     * The status to set the redemption to.
     */
    status: APICustomRewardRedemptionStatus.Canceled|APICustomRewardRedemptionStatus.Fulfilled;
}

/**
 * The list of redemptions that you updated.
 *
 * @remarks The list doesn't include redemptions that weren't found, weren't UNFULFILLED, or belong to a different
 * reward.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-redemption-status
 */
export interface RESTPatchRedemptionStatusResponseBody extends RESTResponseBody<APICustomRewardRedemption> {}
