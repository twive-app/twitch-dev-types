import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "./common";

/**
 * The entitlement's fulfillment status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#get-drops-entitlements
 */
export enum APIDropsEntitlementFulfillmentStatus {
    /**
     * The user claimed the benefit.
     */
    Claimed = "CLAIMED",
    /**
     * The developer granted the benefit that the user claimed.
     */
    Fulfilled = "FULFILLED",
}

/**
 * An item in the list of entitlements.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#get-drops-entitlements
 */
export interface APIDropsEntitlement {
    /**
     * An ID that identifies the entitlement.
     */
    id: string;
    /**
     * An ID that identifies the benefit (reward).
     */
    benefit_id: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the entitlement was granted.
     */
    timestamp: string;
    /**
     * An ID that identifies the user who was granted the entitlement.
     */
    user_id: string;
    /**
     * An ID that identifies the game the user was playing when the reward was entitled.
     */
    game_id: string;
    /**
     * The entitlement’s fulfillment status.
     */
    fulfillment_status: APIDropsEntitlementFulfillmentStatus;
    /**
     * The UTC date and time (in RFC3339 format) of when the entitlement was last updated.
     */
    last_updated: string;
}

/**
 * The query parameters for the *Get Drops Entitlements* endpoint.
 *
 * @remarks Gets an organization's list of entitlements that have been granted to a game, a user, or both.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#get-drops-entitlements
 */
export interface RESTGetDropsEntitlementsQueryParams extends RESTPaginationQueryParams {
    /**
     * An ID that identifies the entitlement to get.
     *
     * @remarks Include this parameter for each entitlement you want to get.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 100 IDs.
     * If you specify *id*, the *user_id*, *game_id*, and *fulfillment_status* filters don't apply.
     */
    id?: string;
    /**
     * An ID that identifies a user that was granted entitlements.
     */
    user_id?: string;
    /**
     * An ID that identifies a game that offered entitlements.
     */
    game_id?: string;
    /**
     * The entitlement's fulfillment status.
     *
     * @remarks Used to filter the list to only those with the specified status.
     * The value is case-insensitive.
     */
    fulfillment_status?: APIDropsEntitlementFulfillmentStatus;
}

/**
 * The list of entitlements.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#get-drops-entitlements
 */
export interface RESTGetDropsEntitlementsResponseBody extends RESTPaginatedResponseBody<APIDropsEntitlement> {}

/**
 * A string that indicates whether the status of the entitlements in the `ids` field were successfully updated.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#update-drops-entitlements
 */
export enum APIUpdatedDropsEntitlementStatus {
    /**
     * The entitlement IDs in the `ids` field are not valid.
     */
    InvalidId = "INVALID_ID",
    /**
     * The entitlement IDs in the `ids` field were not found.
     */
    NotFound = "NOT_FOUND",
    /**
     * The status of the entitlements in the `ids` field were successfully updated.
     */
    Success = "SUCCESS",
    /**
     * The user or organization identified by the user access token is not authorized to update the entitlements.
     */
    Unauthorized = "UNAUTHORIZED",
    /**
     * The update failed.
     *
     * @remarks These are considered transient errors and the request should be retried later.
     */
    UpdateFailed = "UPDATE_FAILED",
}

/**
 * Indicates which entitlements were updated with a specific status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#update-drops-entitlements
 */
export interface APIUpdatedDropsEntitlement {
    /**
     * A string that indicates whether the status of the entitlements in the `ids` field were successfully updated.
     */
    status: APIUpdatedDropsEntitlementStatus;
    /**
     * The list of entitlements that the status in the `status` field applies to.
     */
    ids: string[];
}

/**
 * The request body for the *Update Drops Entitlements* endpoint.
 *
 * @remarks Updates the Drop entitlement's fulfillment status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#update-drops-entitlements
 */
export interface RESTPatchDropsEntitlementRequestBody {
    /**
     * A list of IDs that identify the entitlements to update.
     *
     * @remarks You may specify a maximum of 100 IDs.
     */
    entitlement_ids: string[];
    /**
     * The fulfillment status to set the entitlements to.
     *
     * @remarks The value is case-insensitive.
     */
    fulfillment_status: APIDropsEntitlementFulfillmentStatus;
}

/**
 * A list that indicates which entitlements were successfully updated and those that weren't.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements#update-drops-entitlements
 */
export interface RESTPatchDropsEntitlementsResponseBody extends RESTResponseBody<APIUpdatedDropsEntitlement> {}
