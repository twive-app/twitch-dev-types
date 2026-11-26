import type {RESTResponseBody} from "./common";

/**
 * The type of goal.
 *
 * @see https://dev.twitch.tv/docs/api/reference/goals#get-creator-goals
 */
export enum APICreatorGoalType {
    /**
     * The goal is to increase followers.
     */
    Follower = "follower",
    /**
     * The goal is to increase subscriptions.
     *
     * @remarks This type shows the broadcaster's total tier points from subscriptions, which increase and decrease
     * as users subscribe and unsubscribe.
     */
    Subscription = "subscription",
    /**
     * The goal is to increase subscriptions.
     *
     * @remarks This type shows the broadcaster's total number of subscriptions, which increases and decreases as
     * users subscribe and unsubscribe.
     */
    SubscriptionCount = "subscription_count",
    /**
     * The goal is to increase subscriptions.
     * 
     * @remarks This type shows only the net increase in tier points associated with the subscriptions
     * (it does not account for users that unsubscribed since the goal started).
     */
    NewSubscription = "new_subscription",
    /**
     * The goal is to increase subscriptions.
     * 
     * @remarks This type shows only the net increase in the number of subscriptions
     * (it does not account for users that unsubscribed since the goal started).
     */
    NewSubscriptionCount = "new_subscription_count",
    /**
     * The goal is to increase the amount of Bits used on the channel.
     */
    NewBit = "new_bit",
    /**
     * The goal is to increase the amount of unique Cheerers to Cheer on the channel.
     */
    NewCheerer = "new_cheerer",
}

/**
 * An item in the list of goals.
 *
 * @see https://dev.twitch.tv/docs/api/reference/goals#get-creator-goals
 */
export interface APICreatorGoal {
    /**
     * An ID that identifies this goal.
     */
    id: string;
    /**
     * An ID that identifies the broadcaster that created the goal.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;
    /**
     * The broadcaster’s login name.
     */
    broadcaster_login: string;
    /**
     * The type of goal.
     */
    type: APICreatorGoalType;
    /**
     * A description of the goal. Is an empty string if not specified.
     */
    description: string;
    /**
     * The goal’s current value.
     *
     * @remarks The goal’s type determines how this value is increased or decreased.
     * - If type is `follower`, this field is set to the broadcaster's current number of followers.
     *   This number increases with new followers and decreases when users unfollow the broadcaster.
     * - If type is `subscription`, this field is increased and decreased by the points value associated
     *   with the subscription tier. For example, if a tier-two subscription is worth 2 points,
     *   this field is increased or decreased by 2, not 1.
     * - If type is `subscription_count`, this field is increased by 1 for each new subscription
     *   and decreased by 1 for each user that unsubscribes.
     * - If type is `new_subscription`, this field is increased by the points value associated
     *   with the subscription tier. For example, if a tier-two subscription is worth 2 points,
     *   this field is increased by 2, not 1.
     * - If type is `new_subscription_count`, this field is increased by 1 for each new subscription.
     * - If type is `new_bit`, this field is increased by the number of Bits used on the channel.
     * - If type is `new_cheerer`, this field is increased by 1 the first time each user Cheers on the channel after
     *   the goal starts. Other ways of using Bits don't count.
     */
    current_amount: number;
    /**
     * The goal’s target value. 
     * For example, if the broadcaster has 200 followers before creating the goal,
     * and their goal is to double that number, this field is set to 400.
     */
    target_amount: number;
    /**
     * The UTC date and time (in RFC3339 format) that the broadcaster created the goal.
     */
    created_at: string;
}

/**
 * The query parameters for the *Get Creator Goals* endpoint.
 *
 * @remarks Gets the broadcaster's list of active goals.
 *
 * @see https://dev.twitch.tv/docs/api/reference/goals#get-creator-goals
 */
export interface RESTGetCreatorGoalsQueryParams {
    /**
     * The ID of the broadcaster that created the goals.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
}

/**
 * The list of goals.
 *
 * @remarks The list is empty if the broadcaster hasn't created goals.
 *
 * @see https://dev.twitch.tv/docs/api/reference/goals#get-creator-goals
 */
export interface RESTGetCreatorGoalsResponseBody extends RESTResponseBody<APICreatorGoal> {}
