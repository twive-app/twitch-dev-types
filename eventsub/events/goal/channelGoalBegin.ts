import type {EventBroadcaster} from "../common";

/**
 * The type of goal.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-begin
 */
export enum ChannelGoalType {
    /**
     * The goal is to increase followers.
     */
    Follow = "follow",
    /**
     * The goal is to increase subscriptions.
     *
     * @remarks This type shows the broadcaster's total tier points from subscriptions, which increase and decrease as
     * users subscribe and unsubscribe.
     */
    Subscription = "subscription",
    /**
     * The goal is to increase subscriptions.
     *
     * @remarks This type shows the broadcaster's total number of subscriptions, which increases and decreases as users
     * subscribe and unsubscribe.
     */
    SubscriptionCount = "subscription_count",
    /**
     * The goal is to increase subscriptions.
     *
     * @remarks This type shows only the net increase in tier points associated with the subscriptions (it does not
     * account for users that unsubscribed since the goal started).
     */
    NewSubscription = "new_subscription",
    /**
     * The goal is to increase subscriptions.
     *
     * @remarks This type shows only the net increase in the number of subscriptions (it does not account for users that
     * unsubscribed since the goal started).
     */
    NewSubscriptionCount = "new_subscription_count",
    /**
     * The goal is to increase the amount of Bits used on the channel.
     */
    NewBit = "new_bit",
    /**
     * The goal is to increase the number of unique Cheerers to Cheer on the channel.
     */
    NewCheerer = "new_cheerer",
}

/**
 * Notifies the subscriber when a goal begins on the specified broadcaster's channel.
 *
 * @remarks A goal begins when the broadcaster or one of the channel's editors creates it, or when Twitch starts one
 * automatically.
 * For example, when the stream ends, an achieved goal that's set to renew automatically is replaced by a new goal of
 * the same type with a new target.
 * It's possible to receive the Begin event after receiving Progress events.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-begin
 */
export interface ChannelGoalBeginEvent extends EventBroadcaster {
    /**
     * An ID that identifies the goal.
     *
     * @remarks The **channel.goal.progress** and **channel.goal.end** events for this goal carry the same ID, and it
     * matches the `id` that Get Creator Goals returns.
     */
    id: string;
    /**
     * The type of goal.
     */
    type: ChannelGoalType;
    /**
     * A description of the goal.
     *
     * @remarks Is an empty string if not specified.
     * The description may contain a maximum of 40 characters.
     * Goals whose `type` is **new_bit** or **new_cheerer** don't have a description, so this field is always an empty
     * string for them.
     */
    description: string;
    /**
     * The goal's current value.
     *
     * @remarks The goal's `type` determines how this value is increased or decreased.
     * If `type` is **follow**, this field is set to the broadcaster's current number of followers.
     * This number increases with new followers and decreases when users unfollow the broadcaster.
     * If `type` is **subscription**, this field is increased and decreased by the points value associated with the
     * subscription tier.
     * For example, if a tier-two subscription is worth 2 points, this field is increased or decreased by 2, not 1.
     * If `type` is **subscription_count**, this field is increased by 1 for each new subscription and decreased by 1
     * for each user that unsubscribes.
     * If `type` is **new_subscription**, this field is increased by the points value associated with the subscription
     * tier.
     * For example, if a tier-two subscription is worth 2 points, this field is increased by 2, not 1.
     * If `type` is **new_subscription_count**, this field is increased by 1 for each new subscription.
     * If `type` is **new_bit**, this field is increased by the number of Bits used on the channel.
     * If `type` is **new_cheerer**, this field is increased by 1 the first time each user Cheers on the channel after
     * the goal starts.
     * Other ways of using Bits don't count.
     * In the Begin event, this field is the goal's starting value: the broadcaster's current number of followers for
     * **follow** goals, the channel's current subscription points or number of subscriptions for **subscription** and
     * **subscription_count** goals, and 0 for **new_subscription**, **new_subscription_count**, **new_bit** and
     * **new_cheerer** goals.
     */
    current_amount: number;
    /**
     * The goal's target value.
     *
     * @remarks For example, if the broadcaster has 200 followers before creating the goal, and their goal is to double
     * that number, this field is set to 400.
     */
    target_amount: number;
    /**
     * The UTC timestamp in {@link https://datatracker.ietf.org/doc/html/rfc3339 RFC 3339} format, which indicates when
     * the goal began.
     */
    started_at: string;
}
