import type {EventBroadcaster} from "../common";
import type {ChannelChatBadge, ChannelChatMessage, ChannelChatMessageType} from "./common";

/**
 * Metadata if this message is a cheer.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageCheer {
    /**
     * The amount of Bits the user cheered.
     */
    bits: number;
}

/**
 * Metadata if this message is a reply.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageReply {
    /**
     * An ID that uniquely identifies the parent message that this message is replying to.
     */
    parent_message_id: string;
    /**
     * The message body of the parent message.
     */
    parent_message_body: string;
    /**
     * User ID of the sender of the parent message.
     */
    parent_user_id: string;
    /**
     * Username of the sender of the parent message.
     */
    parent_user_name: string;
    /**
     * User login of the sender of the parent message.
     */
    parent_user_login: string;
    /**
     * An ID that identifies the parent message of the reply thread.
     */
    thread_message_id: string;
    /**
     * User ID of the sender of the thread's parent message.
     */
    thread_user_id: string;
    /**
     * Username of the sender of the thread's parent message.
     */
    thread_user_name: string;
    /**
     * User login of the sender of the thread's parent message.
     */
    thread_user_login: string;
}

/**
 * The `channel.chat.message` subscription type sends a notification when any user sends a message to a channel's chat
 * room.
 *
 * @remarks If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's
 * chat join limits.
 * The subscription request fails with **403 Forbidden** if the user in *user_id* is banned from the broadcaster's chat
 * room, or if the user in *user_id* or the broadcaster is suspended.
 * If the user in *user_id* is later banned from the chat room, the subscription is revoked with the status
 * **chat_user_banned**.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageEvent extends EventBroadcaster {
    /**
     * The user ID of the user that sent the message.
     */
    chatter_user_id: string;
    /**
     * The username of the user that sent the message.
     */
    chatter_user_name: string;
    /**
     * The user login of the user that sent the message.
     */
    chatter_user_login: string;
    /**
     * A UUID that identifies the message.
     */
    message_id: string;
    /**
     * The structured chat message.
     */
    message: ChannelChatMessage;
    /**
     * The type of message.
     *
     * @remarks In a shared chat session, copies of the message delivered to other participants' channels always have
     * **text**.
     */
    message_type: ChannelChatMessageType;
    /**
     * List of chat badges.
     */
    badges: ChannelChatBadge[];
    /**
     * Metadata if this message is a cheer.
     */
    cheer: ChannelChatMessageCheer|null;
    /**
     * The color of the user's name in the chat room.
     *
     * @remarks This is a hexadecimal RGB color code in the form, `#<RGB>`.
     * This tag may be empty if it is never set.
     */
    color: string;
    /**
     * Metadata if this message is a reply.
     */
    reply: ChannelChatMessageReply|null;
    /**
     * The ID of a channel points custom reward that was redeemed.
     */
    channel_points_custom_reward_id: string|null;
    /**
     * An ID for the type of animation selected as part of a Power-ups message effect.
     *
     * @remarks Is **null** unless `message_type` is **power_ups_message_effect**.
     */
    channel_points_animation_id: string|null;
    /**
     * The broadcaster user ID of the channel the message was sent from.
     *
     * @remarks Is null when the message happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_broadcaster_user_id: string|null;
    /**
     * The username of the broadcaster of the channel the message was sent from.
     *
     * @remarks Is null when the message happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_broadcaster_user_name: string|null;
    /**
     * The login of the broadcaster of the channel the message was sent from.
     *
     * @remarks Is null when the message happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_broadcaster_user_login: string|null;
    /**
     * The UUID that identifies the source message from the channel the message was sent from.
     *
     * @remarks Is null when the message happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_message_id: string|null;
    /**
     * The list of chat badges for the chatter in the channel the message was sent from.
     *
     * @remarks Is null when the message happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_badges: ChannelChatBadge[]|null;
    /**
     * Whether a message sent during a shared chat session was sent only to the source channel.
     *
     * @remarks Can be **true** only in the source channel's own notification, where the `source_*` fields are **null**.
     * Copies delivered to the other channels in the session always have **false**.
     * Is **null** if the message isn't sent during a shared chat session.
     */
    is_source_only: boolean|null;
}
