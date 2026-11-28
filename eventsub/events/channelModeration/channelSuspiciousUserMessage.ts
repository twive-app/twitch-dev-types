import type {ChannelSuspiciousUserLowTrustStatus} from "./channelSuspiciousUserUpdate";
import type {EventBroadcaster, EventUser} from "../common";

/**
 * The user types that apply to the suspicious user.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export enum ChannelSuspiciousUserType {
    /**
     * The user was manually added as a suspicious user.
     */
    ManuallyAdded = "manually_added",
    /**
     * The user was detected as a possible ban evader.
     */
    BanEvader = "ban_evader",
    /**
     * The user is banned in a channel that shares ban information with the broadcaster's channel.
     */
    BannedInSharedChannels = "banned_in_shared_channel",
}

/**
 * A ban evasion likelihood value that Twitch applied to the user automatically.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export enum ChannelSuspiciousUserBanEvasionEvaluation {
    /**
     * Twitch hasn't evaluated the user, or evaluated them as unlikely to be evading a ban.
     */
    Unknown = "unknown",
    /**
     * The user is possibly evading a ban.
     */
    Possible = "possible",
    /**
     * The user is likely evading a ban.
     */
    Likely = "likely",
}

/**
 * The type of message fragment.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export enum ChannelSuspiciousUserMessageFragmentType {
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
 * Metadata pertaining to the cheermote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export interface ChannelSuspiciousUserMessageFragmentCheermote {
    /**
     * The name portion of the Cheermote string that you use in chat to cheer Bits.
     *
     * @remarks The full Cheermote string is the concatenation of {prefix} + {number of Bits}.
     * **For example**, if the prefix is “Cheer” and you want to cheer 100 Bits, the full Cheermote string is Cheer100.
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
     */
    tier: number;
}

/**
 * Metadata pertaining to the emote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export interface ChannelSuspiciousUserMessageFragmentEmote {
    /**
     * An ID that uniquely identifies this emote.
     */
    id: string;
    /**
     * An ID that identifies the emote set that the emote belongs to.
     */
    emote_set_id: string;
}

/**
 * A fragment of the chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export interface ChannelSuspiciousUserMessageFragment {
    /**
     * The type of message fragment.
     */
    type: ChannelSuspiciousUserMessageFragmentType;
    /**
     * Message text in fragment.
     */
    text: string;
    /**
     * Metadata pertaining to the cheermote.
     */
    cheermote: ChannelSuspiciousUserMessageFragmentCheermote|null;
    /**
     * Metadata pertaining to the emote.
     */
    emote: ChannelSuspiciousUserMessageFragmentEmote|null;
}

/**
 * The structured chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export interface ChannelSuspiciousUserMessage {
    /**
     * The UUID that identifies the message.
     */
    message_id: string;
    /**
     * The chat message in plain text.
     */
    text: string;
    /**
     * Ordered list of chat message fragments.
     */
    fragments: ChannelSuspiciousUserMessageFragment[];
}

/**
 * The `channel.suspicious_user.message` subscription type sends a notification when a suspicious user sends a chat
 * message in the broadcaster's channel.
 *
 * @remarks Only users whose status is **active_monitoring** or **restricted** trigger the notification.
 * The notification is sent even when the message doesn't appear in chat: a **restricted** user's messages are withheld
 * from chat, and AutoMod may hold the message for review.
 * In a shared chat session, the notification is sent only for the channel where the user sent the message.
 * If AutoMod holds the message and a moderator allows it, you may receive a second notification for the allowed
 * message, with a different `message_id`.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export interface ChannelSuspiciousUserMessageEvent extends EventBroadcaster, EventUser {
    /**
     * The status set for the suspicious user.
     */
    low_trust_status: ChannelSuspiciousUserLowTrustStatus.ActiveMonitoring|ChannelSuspiciousUserLowTrustStatus.Restricted;
    /**
     * The IDs of the channels that share ban information with the broadcaster's channel and where the suspicious user
     * is permanently banned.
     *
     * @remarks Is **null** if the user isn't banned in any of those channels.
     */
    shared_ban_channel_ids: string[]|null;
    /**
     * The user types that apply to the suspicious user.
     *
     * @remarks Contains at least one of the following values.
     */
    types: ChannelSuspiciousUserType[];
    /**
     * A ban evasion likelihood value that Twitch applied to the user automatically.
     */
    ban_evasion_evaluation: ChannelSuspiciousUserBanEvasionEvaluation;
    /**
     * The structured chat message.
     */
    message: ChannelSuspiciousUserMessage;
}
