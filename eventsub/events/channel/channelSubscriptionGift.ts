import type {EventBroadcaster} from "../common";
import type {ChannelSubscriptionTier} from "./common";

/**
 * The `channel.subscription.gift` subscription type sends a notification when a user gives one or more gifted
 * subscriptions in a channel.
 *
 * @remarks Gift subscriptions that Twitch sends in the channel also send a notification, for example the gifts that
 * match a viewer's community gift during some gift-matching promotions.
 * In these notifications, `user_id`, `user_login` and `user_name` identify the account that sent the gifts, and `total`
 * is the number of gifts it sent.
 * If the gift being matched was anonymous, those fields are **null** and `is_anonymous` is **true**.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-gift
 */
export interface ChannelSubscriptionGiftEvent extends EventBroadcaster {
    /**
     * The user ID of the user who sent the subscription gift.
     *
     * @remarks Set to **null** if it was an anonymous subscription gift.
     */
    user_id: string|null;
    /**
     * The user login of the user who sent the gift.
     *
     * @remarks Set to **null** if it was an anonymous subscription gift.
     */
    user_login: string|null;
    /**
     * The user display name of the user who sent the gift.
     *
     * @remarks Set to **null** if it was an anonymous subscription gift.
     */
    user_name: string|null;
    /**
     * The number of subscriptions in the subscription gift.
     *
     * @remarks During some gift-matching promotions, this count also includes the subscriptions added to match the
     * gift.
     */
    total: number;
    /**
     * The tier of subscriptions in the subscription gift.
     */
    tier: ChannelSubscriptionTier;
    /**
     * The total number of subscriptions this user has gifted in the channel, including the subscriptions in this gift.
     *
     * @remarks A multi-month gift subscription counts once for each month it lasts.
     * This value is **null** for anonymous gifts, if the gifter is the broadcaster, or if the gifter has opted out of
     * sharing this information.
     */
    cumulative_total: number|null;
    /**
     * Whether the subscription gift was anonymous.
     */
    is_anonymous: boolean;
}
