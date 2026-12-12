import type {EventBroadcaster, EventUser} from "../common";
import type {ChannelSubscriptionTier} from "./common";

/**
 * The `channel.subscribe` subscription type sends a notification when a user starts a new subscription to the specified
 * channel, including when the user receives a gift subscription.
 *
 * @remarks This includes users who subscribe again after a previous subscription ended, users who upgrade to a higher
 * tier, users who start a new recurring subscription after canceling their current one, and users who switch from a
 * gift, Prime, or sub token subscription to a paid one.
 * The notification is sent when the user subscribes, even if the new subscription doesn't start until the current one
 * ends.
 * Automatic renewals of a recurring subscription don't send a notification.
 * To get the resubscription messages that users share in chat, use `channel.subscription.message`.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscribe
 */
export interface ChannelSubscribeEvent extends EventUser, EventBroadcaster {
    /**
     * The tier of the subscription.
     */
    tier: ChannelSubscriptionTier;
    /**
     * Whether the subscription is a gift.
     */
    is_gift: boolean;
    /**
     * Whether the subscription starts as a free trial.
     *
     * @remarks Is **true** if the user started a free trial.
     * The notification is sent when the trial starts, before the user's first payment.
     */
    is_free_trial: boolean;
}
