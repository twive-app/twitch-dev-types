import type {EventUser} from "../common";

/**
 * The type of message fragment.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export enum ChannelChatMessageFragmentType {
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
    /**
     * The fragment is a mention of a user.
     */
    Mention = "mention",
    /**
     * The fragment is a GIF.
     */
    Gif = "gif",
}

/**
 * The formats that the emote is available in.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export enum ChannelChatMessageFragmentEmoteFormat {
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
 * Metadata pertaining to the emote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageFragmentEmote {
    /**
     * An ID that uniquely identifies this emote.
     */
    id: string;
    /**
     * An ID that identifies the emote set that the emote belongs to.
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
    format: ChannelChatMessageFragmentEmoteFormat[];
}

/**
 * Metadata pertaining to the cheermote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageFragmentCheermote {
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
     */
    tier: number;
}

/**
 * Metadata pertaining to the GIF.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageFragmentGif {
    /**
     * An ID that uniquely identifies this GIF.
     */
    id: string;
    /**
     * The URL of the GIF asset.
     *
     * @remarks Applications rendering the GIF must use the full URL provided; it must not be modified.
     */
    url: string;
}

/**
 * A fragment of the chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageFragment {
    /**
     * The type of message fragment.
     */
    type: ChannelChatMessageFragmentType;
    /**
     * Message text in fragment.
     */
    text: string;
    /**
     * Metadata pertaining to the cheermote.
     */
    cheermote: ChannelChatMessageFragmentCheermote|null;
    /**
     * Metadata pertaining to the emote.
     */
    emote: ChannelChatMessageFragmentEmote|null;
    /**
     * Metadata pertaining to the mention.
     */
    mention: EventUser|null;
    /**
     * Metadata pertaining to the GIF.
     */
    gif: ChannelChatMessageFragmentGif|null;
}

/**
 * The structured chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessage {
    /**
     * The chat message in plain text.
     *
     * @remarks If the message was sent with the /me command, the text begins with `\u0001ACTION ` and ends with
     * `\u0001`, and `fragments` contain only the message itself.
     * If the message is a reply, the text and `fragments` begin with @ and the display name of the parent message's
     * sender (`parent_user_name`), followed by a space.
     */
    text: string;
    /**
     * Ordered list of chat message fragments.
     */
    fragments: ChannelChatMessageFragment[];
}

/**
 * The type of message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export enum ChannelChatMessageType {
    /**
     * A normal chat message.
     */
    Text = "text",
    /**
     * A highlighted message redeemed with Channel Points.
     */
    ChannelPointsHighlighted = "channel_points_highlighted",
    /**
     * A message sent in subscriber-only mode, redeemed with Channel Points.
     */
    ChannelPointsSubOnly = "channel_points_sub_only",
    /**
     * A message with a Power-ups message effect.
     */
    PowerUpsMessageEffect = "power_ups_message_effect",
    /**
     * A message with a gigantified emote, redeemed with a Power-up.
     */
    PowerUpsGigantifiedEmote = "power_ups_gigantified_emote",
}

/**
 * A chat badge.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatBadge {
    /**
     * An ID that identifies this set of chat badges.
     *
     * @remarks For example, Bits or Subscriber.
     */
    set_id: string;
    /**
     * An ID that identifies this version of the badge.
     *
     * @remarks The ID can be any value.
     * For example, for Bits, the ID is the Bits tier level, but for World of Warcraft, it could be Alliance or Horde.
     */
    id: string;
    /**
     * Contains metadata related to the badge, or an empty string if the badge has none.
     *
     * @remarks For example, the number of months the user has been subscribed for the **subscriber** and **founder**
     * badges, the number of years for the **user-anniversary** badge, or the title of the outcome the user predicted
     * for the **predictions** badge.
     */
    info: string;
}

/**
 * The host channel of a shared chat session.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat
 */
export interface ChannelSharedChatSessionHost {
    /**
     * The User ID of the host channel.
     */
    host_broadcaster_user_id: string;
    /**
     * The display name of the host channel.
     */
    host_broadcaster_user_name: string;
    /**
     * The user login of the host channel.
     */
    host_broadcaster_user_login: string;
}

/**
 * The type of message fragment.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-hold
 */
export enum ChannelChatUserMessageFragmentType {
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
    /**
     * The fragment is a GIF.
     */
    Gif = "gif",
}

/**
 * Metadata pertaining to the emote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-hold
 */
export interface ChannelChatUserMessageFragmentEmote {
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
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-hold
 */
export interface ChannelChatUserMessageFragment {
    /**
     * The type of message fragment.
     */
    type: ChannelChatUserMessageFragmentType;
    /**
     * Message text in a fragment.
     */
    text: string;
    /**
     * Metadata pertaining to the emote.
     */
    emote: ChannelChatUserMessageFragmentEmote|null;
    /**
     * Metadata pertaining to the cheermote.
     */
    cheermote: ChannelChatMessageFragmentCheermote|null;
}

/**
 * The body of the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-hold
 */
export interface ChannelChatUserMessage {
    /**
     * The contents of the message caught by automod.
     */
    text: string;
    /**
     * Ordered list of chat message fragments.
     */
    fragments: ChannelChatUserMessageFragment[];
}
