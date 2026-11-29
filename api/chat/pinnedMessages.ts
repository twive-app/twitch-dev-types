import type {APIPartialUser, RESTResponseBody} from "../common";

/**
 * Cheermote metadata.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export interface APIPinnedChatMessageFragmentCheermote {
    /**
     * The cheermote prefix.
     */
    prefix: string;
    /**
     * The number of bits cheered.
     */
    bits: number;
    /**
     * The cheermote tier.
     */
    tier: number;
}

/**
 * Emote metadata.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export interface APIPinnedChatMessageFragmentEmote {
    /**
     * The emote ID.
     */
    id: string;
    /**
     * The emote set ID.
     */
    emote_set_id: string;
    /**
     * The ID of the emote owner.
     */
    owner_id: string;
    /**
     * The emote's format, as a single-item list: **animated** if the emote is animated; otherwise, **static**.
     */
    format: string[];
}

/**
 * The fragment type.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export enum APIPinnedChatMessageFragmentType {
    /**
     * A plain text fragment.
     */
    Text = "text",
    /**
     * An emote fragment.
     */
    Emote = "emote",
    /**
     * A Cheermote fragment.
     */
    Cheermote = "cheermote",
    /**
     * A fragment that mentions a user.
     */
    Mention = "mention",
}

/**
 * Ordered list of message fragments.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export interface APIPinnedChatMessageFragment {
    /**
     * The fragment type.
     */
    type: APIPinnedChatMessageFragmentType;
    /**
     * Fragment text.
     */
    text: string;
    /**
     * Cheermote metadata.
     *
     * @remarks Null if not a cheermote fragment.
     */
    cheermote: APIPinnedChatMessageFragmentCheermote|null;
    /**
     * Emote metadata.
     *
     * @remarks Null if not an emote fragment.
     */
    emote: APIPinnedChatMessageFragmentEmote|null;
    /**
     * Mention metadata.
     *
     * @remarks Null if not a mention fragment.
     */
    mention: APIPartialUser|null;
}

/**
 * The pinned message content.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export interface APIPinnedChatMessageContent {
    /**
     * Plain text of the message.
     */
    text: string;
    /**
     * Ordered list of message fragments.
     */
    fragments: APIPinnedChatMessageFragment[];
}

/**
 * Pinned messages.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export interface APIPinnedChatMessage {
    /**
     * The ID of the pinned chat message.
     */
    message_id: string;
    /**
     * The ID of the broadcaster.
     */
    broadcaster_id: string;
    /**
     * The ID of the user who sent the pinned message.
     */
    sender_user_id: string;
    /**
     * The login of the user who sent the pinned message.
     */
    sender_user_login: string;
    /**
     * The display name of the user who sent the pinned message.
     */
    sender_user_name: string;
    /**
     * The ID of the user who pinned the message.
     */
    pinned_by_user_id: string;
    /**
     * The login of the user who pinned the message.
     */
    pinned_by_user_login: string;
    /**
     * The display name of the user who pinned the message.
     */
    pinned_by_user_name: string;
    /**
     * The pinned message content.
     *
     * @remarks Null if the content isn't available.
     */
    message: APIPinnedChatMessageContent|null;
    /**
     * RFC3339 timestamp of when the message was pinned.
     */
    starts_at: string;
    /**
     * RFC3339 expiry timestamp.
     *
     * @remarks Null if pinned until stream ends.
     */
    ends_at: string|null;
    /**
     * RFC3339 timestamp of last update.
     */
    updated_at: string;
}

/**
 * The query parameters for the *Get Pinned Chat Message* endpoint.
 *
 * @remarks Gets the currently pinned message for the specified broadcaster's chat room, including message fragments.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export interface RESTGetPinnedChatMessageQueryParams {
    /**
     * The ID of the broadcaster that owns the chat room.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * Pinned messages.
 *
 * @remarks Empty if none pinned.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
 */
export interface RESTGetPinnedChatMessageResponseBody extends RESTResponseBody<APIPinnedChatMessage> {}

/**
 * The query parameters for the *Pin Chat Message* endpoint.
 *
 * @remarks Pins a chat message to the top of the specified broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#pin-chat-message
 */
export interface RESTPutPinChatMessageQueryParams {
    /**
     * The ID of the broadcaster that owns the chat room.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the message to pin.
     */
    message_id: string;
    /**
     * The number of seconds the message should be pinned for.
     *
     * @remarks Minimum: 30.
     * Maximum: 1800.
     * If not specified, the message will be pinned until the stream ends.
     */
    duration_seconds?: number;
}

/**
 * The query parameters for the *Update Pinned Chat Message* endpoint.
 *
 * @remarks Updates the duration of an existing pinned chat message.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#update-pinned-chat-message
 */
export interface RESTPatchPinnedChatMessageQueryParams extends RESTPutPinChatMessageQueryParams {}

/**
 * The query parameters for the *Unpin Chat Message* endpoint.
 *
 * @remarks Unpins a pinned chat message from the specified broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#unpin-chat-message
 */
export interface RESTDeletePinnedChatMessageQueryParams {
    /**
     * The ID of the broadcaster that owns the chat room.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the message to unpin.
     */
    message_id: string;
}
