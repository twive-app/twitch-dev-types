import type {EventBroadcaster} from "../common";

/**
 * The `channel.chat.clear_user_messages` subscription type sends a notification when a user is banned or put in a
 * timeout, which clears all of that user's messages from chat.
 *
 * @remarks If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's
 * chat join limits.
 * The user in *user_id* must be able to join the broadcaster's chat room.
 * If that user is banned from the channel, or either account is suspended, the subscription request fails with **403
 * Forbidden**, and an existing subscription is revoked.
 * Putting that user in a timeout doesn't affect the subscription.
 * During a shared chat session, a ban or timeout in any channel in the session sends this notification for every
 * channel in the session.
 * In each notification, `broadcaster_user_id` is the channel the subscription is for, which may not be the channel
 * where the user in `target_user_id` was banned or put in a timeout.
 * The payload doesn't identify that channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-clear-user-messages
 */
export interface ChannelChatClearUserMessagesEvent extends EventBroadcaster {
    /**
     * The ID of the user that was banned or put in a timeout.
     *
     * @remarks All of their messages are deleted.
     */
    target_user_id: string;
    /**
     * The user name of the user that was banned or put in a timeout.
     */
    target_user_name: string;
    /**
     * The user login of the user that was banned or put in a timeout.
     */
    target_user_login: string;
}
