import type {EventBroadcaster} from "../common";

/**
 * The `channel.chat.clear` subscription type sends a notification when the broadcaster or one of their moderators
 * clears all messages from the chat room.
 *
 * @remarks For example, they use the /clear command in chat, call Delete Chat Messages without *message_id*, or turn on
 * Shield Mode with its clear chat setting enabled.
 * If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's chat join
 * limits.
 * The user in *user_id* must be able to join the broadcaster's chat room.
 * If that user is banned from the channel, or either account is suspended, the subscription request fails with **403
 * Forbidden**, and an existing subscription is revoked.
 * With an app access token, if the broadcaster hasn't granted **channel:bot** and the user in *user_id* is no longer
 * one of the broadcaster's moderators, Twitch doesn't revoke the subscription right away.
 * The next time the broadcaster's chat is cleared, Twitch revokes the subscription with status
 * **authorization_revoked** (not **moderator_removed**) instead of sending the notification.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-clear
 */
export interface ChannelChatClearEvent extends EventBroadcaster {}
