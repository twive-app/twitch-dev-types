import type {
    EventSubConduitTransport,
    EventSubSubscription,
    EventSubSubscriptionCondition,
    EventSubSubscriptionStatus,
    EventSubSubscriptionType,
    EventSubSubscriptionVersion,
    EventSubWebhookTransport,
    EventSubWebSocketSubscriptionTransport,
} from "../eventsub";
import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "./common";

/**
 * The request body for the *Create EventSub Subscription* endpoint.
 *
 * @remarks Creates an EventSub subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription
 */
export interface RESTPostEventSubSubscriptionRequestBody {
    /**
     * The type of subscription to create.
     *
     * @remarks For a list of subscriptions that you can create, see {@link
     * https://dev.twitch.tv/docs/eventsub/reference Subscription Types}.
     */
    type: EventSubSubscriptionType;
    /**
     * The version number that identifies the definition of the subscription type that you want the response to use.
     */
    version: EventSubSubscriptionVersion;
    /**
     * A JSON object that contains the parameter values that are specific to the specified subscription type.
     *
     * @remarks For the object's required and optional fields, see the subscription type's documentation.
     */
    condition: EventSubSubscriptionCondition;
    /**
     * The transport details that you want Twitch to use when sending you notifications.
     */
    transport: EventSubConduitTransport|EventSubWebhookTransport|EventSubWebSocketSubscriptionTransport;
    /**
     * Whether notifications are batched, so that a single notification can contain multiple events.
     *
     * @remarks Must be **true** for {@link https://dev.twitch.tv/docs/eventsub/reference/drop#drop-entitlement-grant
     * drop.entitlement.grant} subscriptions, and **false** or omitted for all other subscription types.
     */
    is_batching_enabled?: boolean;
}

/**
 * A list that contains the single subscription that you created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription
 */
export interface RESTPostEventSubSubscriptionResponseBody extends RESTResponseBody<EventSubSubscription> {
    /**
     * The total number of subscriptions you’ve created.
     */
    total: number;
    /**
     * The sum of all of your subscription costs.
     * {@link https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits Learn More}
     */
    total_cost: number;
    /**
     * The maximum total cost that you’re allowed to incur for all subscriptions you create.
     */
    max_total_cost: number;
}

/**
 * The query parameters for the *Delete EventSub Subscription* endpoint.
 *
 * @remarks Deletes an EventSub subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#delete-eventsub-subscription
 */
export interface RESTDeleteEventSubSubscriptionQueryParams {
    /**
     * The ID of the subscription to delete.
     */
    id: string;
}

/**
 * The query parameters for the *Get EventSub Subscriptions* endpoint.
 *
 * @remarks Gets a list of EventSub subscriptions that the client in the access token created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#get-eventsub-subscriptions
 */
export interface RESTGetEventSubSubscriptionsQueryParams extends RESTPaginationQueryParams {
    /**
     * Filter subscriptions by its status.
     */
    status?: EventSubSubscriptionStatus;
    /**
     * Filter subscriptions by subscription type.
     *
     * @remarks For a list of subscription types, see {@link https://dev.twitch.tv/docs/eventsub/reference Subscription
     * Types}.
     */
    type?: EventSubSubscriptionType;
    /**
     * Filter subscriptions by user ID.
     *
     * @remarks The response contains subscriptions where this ID matches a user ID that you specified in the
     * **Condition** object when you {@link
     * https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription created the subscription}.
     */
    user_id?: string;
    /**
     * Returns an array with the subscription matching the ID (as long as it is owned by the client making the request),
     * or an empty array if there is no matching subscription.
     */
    subscription_id?: string;
    /**
     * Filter subscriptions by {@link https://dev.twitch.tv/docs/eventsub/handling-conduit-events conduit}
     *
     * @remarks ID.
     */
    conduit_id?: string;
}

/**
 * The list of subscriptions.
 *
 * @remarks The list is ordered by the oldest subscription first.
 * The list is empty if the client hasn't created subscriptions or there are no subscriptions that match the specified
 * filter criteria.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#get-eventsub-subscriptions
 */
export interface RESTGetEventSubSubscriptionsResponseBody extends RESTPaginatedResponseBody<EventSubSubscription> {
    /**
     * The total number of subscriptions you’ve created.
     */
    total: number;
    /**
     * The sum of all of your subscription costs.
     * {@link https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits Learn More}
     */
    total_cost: number;
    /**
     * The maximum total cost that you’re allowed to incur for all subscriptions you create.
     */
    max_total_cost: number;
}
