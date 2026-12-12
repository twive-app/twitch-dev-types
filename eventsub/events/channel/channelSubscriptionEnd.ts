import type {EventBroadcaster, EventUser} from "../common";
import type {ChannelSubscriptionTier} from "./common";

/**
 * The `channel.subscription.end` subscription type sends a notification when a subscription to the specified channel
 * ends.
 *
 * @remarks Most subscriptions end when their subscribed period runs out without being renewed, but a subscription can
 * also end early, for example when it's refunded.
 * The user may still be subscribed to the channel.
 * For example, when a gift subscription is followed by a paid subscription, or when the user upgrades to a higher tier,
 * the earlier subscription ends separately.
 * To check whether the user is still subscribed, use Get Broadcaster Subscriptions.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-end
 */
export interface ChannelSubscriptionEndEvent extends EventUser, EventBroadcaster {
    /**
     * The tier of the subscription that ended.
     */
    tier: ChannelSubscriptionTier;
    /**
     * Whether the subscription was a gift.
     */
    is_gift: boolean;
    /**
     * Whether the subscription that ended was a free trial the user never paid for.
     *
     * @remarks Is **true** if the trial ended or was canceled before the first payment.
     * Is **false** if the user paid at least once, including a trial that converted and was later refunded.
     */
    is_free_trial: boolean;
}
