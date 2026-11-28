import type {EventBroadcaster, EventUser} from "../common";
import type {ChannelSubscriptionTier} from "./common";

/**
 * The emote ID and the start and end positions where the emote appears in the text.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-message
 */
export interface ChannelSubscriptionMessageEmote {
    /**
     * The zero-based byte offset in the UTF-8 encoded `text` where the emote starts.
     */
    begin: number;
    /**
     * The zero-based byte offset in the UTF-8 encoded `text` of the emote's last byte.
     *
     * @remarks The range is inclusive.
     */
    end: number;
    /**
     * The emote ID.
     */
    id: string;
}

/**
 * An object that contains the resubscription message and emote information needed to recreate the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-message
 */
export interface ChannelSubscriptionMessage {
    /**
     * The text of the resubscription chat message.
     *
     * @remarks Is an empty string if the user didn't include a message, if AutoMod rejected the message, or if the
     * notice was posted automatically.
     */
    text: string;
    /**
     * An array that includes the emote ID and start and end positions for where the emote appears in the text.
     *
     * @remarks Is **null** if the message contains no emotes.
     */
    emotes: ChannelSubscriptionMessageEmote[]|null;
}

/**
 * The `channel.subscription.message` subscription type sends a notification when a user shares their resubscription in
 * a specific channel's chat, with or without a message.
 *
 * @remarks In some cases, Twitch also posts a resubscription notice on its own when a user who has subscribed to the
 * channel before starts a new subscription to it.
 * That notice also sends this notification, with an empty message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-message
 */
export interface ChannelSubscriptionMessageEvent extends EventUser, EventBroadcaster {
    /**
     * The tier of the user's subscription.
     */
    tier: ChannelSubscriptionTier;
    /**
     * An object that contains the resubscription message and emote information needed to recreate the message.
     */
    message: ChannelSubscriptionMessage;
    /**
     * The total number of months the user has been subscribed to the channel.
     */
    cumulative_months: number;
    /**
     * The number of consecutive months the user's current subscription has been active.
     *
     * @remarks This value is **null** if the user has opted out of sharing this information.
     */
    streak_months: number|null;
    /**
     * The month duration of the subscription.
     */
    duration_months: number;
}
