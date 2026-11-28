import type {EventBroadcaster} from "../common";

/**
 * The `channel.chat.message_delete` subscription type sends a notification when the broadcaster or a moderator removes
 * a specific message from the chat room.
 *
 * @remarks If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's
 * chat join limits.
 * The user in *user_id* must be able to join the broadcaster's chat room.
 * If that user is banned from the channel, or either account is suspended, the subscription request fails with **403
 * Forbidden**, and an existing subscription is revoked.
 * In a shared chat session, removing a message from the chat it was sent in also removes its copies from the other
 * participating channels' chats.
 * Each of those channels receives its own notification, with its own `broadcaster_user_id`, `broadcaster_user_name` and
 * `broadcaster_user_login`, and the `message_id` of the copy in its chat.
 * Removing a copy removes only that copy.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message-delete
 */
export interface ChannelChatMessageDeleteEvent extends EventBroadcaster {
    /**
     * The ID of the user whose message was deleted.
     */
    target_user_id: string;
    /**
     * The username of the user whose message was deleted.
     */
    target_user_name: string;
    /**
     * The user login of the user whose message was deleted.
     */
    target_user_login: string;
    /**
     * A UUID that identifies the message that was removed.
     */
    message_id: string;
}
