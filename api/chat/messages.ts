import type {RESTResponseBody} from "../common";

/**
 * Code for why the message was dropped.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-message
 */
export enum APIChatMessageDropReasonCode {
    /**
     * The message is identical to the previous message the sender sent less than 30 seconds ago.
     */
    MsgDuplicate = "msg_duplicate",
    /**
     * The sender is permanently banned from the chat room.
     */
    UserBanned = "user_banned",
    /**
     * The sender has a warning they must acknowledge before they can chat.
     */
    UserWarned = "user_warned",
    /**
     * The sender is timed out in the chat room.
     */
    UserTimedOut = "user_timed_out",
    /**
     * The chat room is in emote-only mode.
     */
    EmoteOnlyMode = "emote_only_mode",
    /**
     * The chat room is in slow mode and the sender is sending messages too quickly.
     */
    SlowMode = "slow_mode",
    /**
     * The chat room is in followers-only mode.
     */
    FollowersOnlyMode = "followers_only_mode",
    /**
     * The chat room is in subscribers-only mode.
     */
    SubsOnlyMode = "subs_only_mode",
    /**
     * The chat room is in unique-chat mode and the message is not unique.
     */
    UniqueMode = "unique_mode",
    /**
     * The chat room requires a verified account to chat.
     */
    VerifiedAccount = "verified_account",
    /**
     * The message conflicts with the channel's moderation settings.
     */
    ChannelSettings = "channel_settings",
    /**
     * AutoMod is holding the message for review.
     */
    AutomodHeld = "automod_held",
    /**
     * The message could not be sent. See `message` for details.
     */
    MsgRejected = "msg_rejected",
    /**
     * The message contains too many characters that cannot be processed.
     */
    MsgBadCharacters = "msg_bad_characters",
    /**
     * The sender's email address is banned from the channel.
     */
    BannedEmailAlias = "banned_email_alias",
    /**
     * The sender's phone number is banned from the channel.
     */
    BannedPhoneAlias = "banned_phone_alias",
    /**
     * The chat room requires a verified phone number to chat.
     */
    VerifiedPhoneNumber = "verified_phone_number",
    /**
     * The channel does not exist or is suspended.
     */
    ChannelSuspended = "channel_suspended",
}

/**
 * The reason the message was dropped, if any.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-message
 */
export interface APIChatMessageDropReason {
    /**
     * Code for why the message was dropped.
     */
    code: APIChatMessageDropReasonCode;
    /**
     * Message for why the message was dropped.
     */
    message: string;
}

/**
 * Information about a chat message that was sent.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-message
 */
export interface APIChatMessage {
    /**
     * The message id for the message that was sent.
     */
    message_id: string;
    /**
     * If the message passed all checks and was sent.
     */
    is_sent: boolean;
    /**
     * The reason the message was dropped, if any.
     *
     * @remarks Is **null** if the message was sent.
     */
    drop_reason: APIChatMessageDropReason|null;
}

/**
 * The request body for the *Send Chat Message* endpoint.
 *
 * @remarks Sends a message to the broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-message
 */
export interface RESTPostChatMessageRequestBody {
    /**
     * The ID of the broadcaster whose chat room the message will be sent to.
     */
    broadcaster_id: string;
    /**
     * The ID of the user sending the message.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    sender_id: string;
    /**
     * The message to send.
     *
     * @remarks The message is limited to a maximum of 500 characters.
     * Chat messages can also include emoticons.
     * To include emoticons, use the name of the emote.
     * The names are case-sensitive.
     * Don't include colons around the name (e.g., :bleedPurple:).
     * If Twitch recognizes the name, Twitch converts the name to the emote before writing the chat message to the chat
     * room.
     */
    message: string;
    /**
     * The ID of the chat message being replied to.
     */
    reply_parent_message_id?: string;
    /**
     * **NOTE:** This parameter can only be set when utilizing an App Access Token.
     *
     * @remarks It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.
     * Determines if the chat message is sent only to the source channel (defined by *broadcaster_id*) during a shared
     * chat session.
     * This has no effect if the message is not sent during a shared chat session.
     * If this parameter is not set, the default value when using an App Access Token is **true**.
     * If you prefer to send a chat message to all channels in a shared chat session, set this parameter to **false**.
     */
    for_source_only?: boolean;
    /**
     * If true, the message will be sent and immediately pinned.
     *
     * @remarks Default: false.
     * Cannot be combined with *reply_parent_message_id* or *for_source_only*.
     * When *pin* is true, additionally requires the **moderator:manage:chat_messages** scope and the sender must be the
     * broadcaster or a moderator.
     * Messages pinned via this endpoint are always pinned for 20 minutes.
     * If the pin fails, the message is not sent.
     */
    pin?: boolean;
}

/**
 * The response body of the *Send Chat Message* endpoint.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-message
 */
export interface RESTPostChatMessageResponseBody extends RESTResponseBody<APIChatMessage> {}
