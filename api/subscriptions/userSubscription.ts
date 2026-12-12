import type {RESTResponseBody} from "../common";
import type {APISubscriptionTier} from "./common";

/**
 * Object with information about the user's subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/subscriptions#check-user-subscription
 */
export interface APIUserSubscription {
    /**
     * 	An ID that identifies the broadcaster.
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
     * The ID of the user that gifted the subscription.
     *
     * @remarks The object includes this field only if `is_gift` is **false**.
     */
    gifter_id: string;
    /**
     * The gifter’s login name.
     *
     * @remarks The object includes this field only if `is_gift` is **false**.
     */
    gifter_login: string;
    /**
     * The gifter’s display name.
     *
     * @remarks The object includes this field only if `is_gift` is **false**.
     */
    gifter_name: string;
    /**
     * A Boolean value that determines whether the subscription is in a free trial.
     *
     * @remarks Is **true** while the user is in the free trial period,
     * and **false** once the user pays for the subscription.
     */
    is_free_trial: boolean;
    /**
     * A Boolean value that determines whether the subscription is a gift subscription.
     *
     * @remarks Is **true** if the subscription was gifted.
     */
    is_gift: boolean;
    /**
     * The type of subscription.
     */
    tier: APISubscriptionTier;
}

/**
 * The query parameters for the *Check User Subscription* endpoint.
 *
 * @remarks Checks whether the user subscribes to the broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/subscriptions#check-user-subscription
 */
export interface RESTGetUserSubscriptionQueryParams {
    /**
     * The ID of a partner or affiliate broadcaster.
     */
    broadcaster_id: string;
    /**
     * The ID of the user that you're checking to see whether they subscribe to the broadcaster in *broadcaster_id*.
     *
     * @remarks If you use a user access token, this ID must match the user ID in the token.
     */
    user_id: string;
}

/**
 * A list that contains a single object with information about the user's subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/subscriptions#check-user-subscription
 */
export interface RESTGetUserSubscriptionResponseBody extends RESTResponseBody<APIUserSubscription> {}
