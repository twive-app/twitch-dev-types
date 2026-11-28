import type {EventBroadcaster, EventUser} from "../common";

/**
 * The types of Bits usage.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export enum ChannelBitsUseType {
    /**
     * The user cheered Bits in chat.
     */
    Cheer = "cheer",
    /**
     * The user redeemed a Power-up with Bits.
     */
    PowerUp = "power_up",
    /**
     * The user redeemed a Custom Power-up with Bits.
     */
    CustomPowerUp = "custom_power_up",
}

/**
 * The type of message fragment.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export enum ChannelBitsUseMessageFragmentType {
    /**
     * The fragment is plain text.
     */
    Text = "text",
    /**
     * The fragment is a Cheermote.
     */
    Cheermote = "cheermote",
    /**
     * The fragment is an emote.
     */
    Emote = "emote",
}

/**
 * The formats that the emote is available in.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export enum ChannelBitsUseMessageFragmentEmoteFormat {
    /**
     * An animated GIF is available for this emote.
     */
    Animated = "animated",
    /**
     * A static PNG file is available for this emote.
     */
    Static = "static",
}

/**
 * The metadata pertaining to the emote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUseMessageFragmentEmote {
    /**
     * The ID that uniquely identifies this emote.
     */
    id: string;
    /**
     * The ID that identifies the emote set that the emote belongs to.
     */
    emote_set_id: string;
    /**
     * The ID of the broadcaster who owns the emote.
     */
    owner_id: string;
    /**
     * The formats that the emote is available in.
     *
     * @remarks For example, if the emote is available only as a static PNG, the array contains only static.
     * But if the emote is available as a static PNG and an animated GIF, the array contains static and animated.
     */
    format: ChannelBitsUseMessageFragmentEmoteFormat[];
}

/**
 * The metadata pertaining to the cheermote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUseMessageFragmentCheermote {
    /**
     * The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase.
     *
     * @remarks The full Cheermote string is the concatenation of {prefix} + {number of Bits}.
     * **For example**, if the prefix is "cheer" and you want to cheer 100 Bits, the full Cheermote string is cheer100.
     * When the Cheermote string is entered in chat, Twitch converts it to the image associated with the Bits tier that
     * was cheered.
     */
    prefix: string;
    /**
     * The amount of Bits cheered.
     */
    bits: number;
    /**
     * The minimum number of Bits for the Cheermote tier that the cheer reached.
     *
     * @remarks For example, if a Cheermote's tiers start at 1, 100, 1000, 5000 and 10000 Bits, cheer150 has a `tier` of
     * **100**.
     * It matches the tier `id` in Get Cheermotes.
     */
    tier: number;
}

/**
 * A fragment of the chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUseMessageFragment {
    /**
     * The message text in fragment.
     */
    text: string;
    /**
     * The type of message fragment.
     */
    type: ChannelBitsUseMessageFragmentType;
    /**
     * The metadata pertaining to the emote.
     */
    emote: ChannelBitsUseMessageFragmentEmote|null;
    /**
     * The metadata pertaining to the cheermote.
     */
    cheermote: ChannelBitsUseMessageFragmentCheermote|null;
}

/**
 * An object that contains the user message and emote information needed to recreate the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUseMessage {
    /**
     * The chat message in plain text.
     */
    text: string;
    /**
     * The ordered list of chat message fragments.
     */
    fragments: ChannelBitsUseMessageFragment[];
}

/**
 * The types of Power-ups that can be redeemed with Bits.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export enum ChannelBitsUsePowerUpType {
    /**
     * The Message Effects Power-up.
     */
    MessageEffect = "message_effect",
    /**
     * The On-Screen Celebration Power-up.
     */
    Celebration = "celebration",
    /**
     * The Gigantify an Emote Power-up.
     */
    GigantifyAnEmote = "gigantify_an_emote",
}

/**
 * Emote associated with the reward.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUsePowerUpEmote {
    /**
     * The ID that uniquely identifies this emote.
     */
    id: string;
    /**
     * The human-readable emote token.
     */
    name: string;
}

/**
 * Data about a default (i.e. built-in) Power-up.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUsePowerUp {
    /**
     * The type of Power-up used.
     */
    type: ChannelBitsUsePowerUpType;
    /**
     * Emote associated with the reward.
     */
    emote: ChannelBitsUsePowerUpEmote|null;
    /**
     * The ID of the message effect.
     */
    message_effect_id: string|null;
}

/**
 * Data about a Custom Power-up.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUseCustomPowerUp {
    /**
     * The title of the Custom Power-up.
     */
    title: string;
    /**
     * The ID of the Custom Power-up.
     */
    reward_id: string;
}

/**
 * The `channel.bits.use` subscription type sends a notification whenever Bits are used on a channel.
 *
 * @remarks This event is designed to be an all-purpose event for when Bits are used in a channel and might be updated
 * in the future as more Twitch features use Bits.
 * Currently, this event will be sent when a user: 1.
 * Cheers 1.
 * Uses a Power-up - Will not emit when a streamer uses a Power-up for free in their own channel. 1.
 * Uses a Custom Power-Up - Will not emit when a streamer uses a Power-up for free in their own channel.
 * Bits transactions via Twitch Extensions are not included in this subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUseEvent extends EventBroadcaster, EventUser {
    /**
     * The number of Bits used.
     */
    bits: number;
    /**
     * The type of Bits use.
     */
    type: ChannelBitsUseType;
    /**
     * An object that contains the user message and emote information needed to recreate the message.
     *
     * @remarks If the user didn't include a message, `text` is an empty string.
     * For example, On-Screen Celebration Power-ups and Custom Power-ups that don't require user input never include
     * one.
     */
    message: ChannelBitsUseMessage;
    /**
     * Data about a default (i.e. built-in) Power-up.
     */
    power_up: ChannelBitsUsePowerUp|null;
    /**
     * Data about a Custom Power-up.
     */
    custom_power_up: ChannelBitsUseCustomPowerUp|null;
}
