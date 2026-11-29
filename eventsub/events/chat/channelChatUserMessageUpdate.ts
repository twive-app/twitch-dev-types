import type {EventBroadcaster, EventUser} from "../common";
import type {ChannelChatUserMessage} from "./common";

/**
 * The message's status.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-update
 */
export enum ChannelChatUserMessageUpdateStatus {
    /**
     * A moderator approved the message.
     */
    Approved = "approved",
    /**
     * A moderator denied the message.
     */
    Denied = "denied",
    /**
     * The message is no longer in the queue for review.
     */
    Invalid = "invalid",
}

/**
 * The `channel.chat.user_message_update` subscription type notifies a user when a moderator approves or denies their
 * message that AutoMod is holding for review.
 *
 * @remarks Messages held because they contain a private blocked term don't trigger notifications.
 * If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's chat join
 * limits.
 * The user in *user_id* must be able to join the broadcaster's chat room.
 * If that user is banned from the channel, or either account is suspended, the subscription request fails with **403
 * Forbidden**, and an existing subscription is revoked.
 * Twitch doesn't send a notification when a held message expires without a moderator acting on it.
 * A moderator can still deny the message after it expires, but can't approve it.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-update
 */
export interface ChannelChatUserMessageUpdateEvent extends EventBroadcaster, EventUser {
    /**
     * The message's status.
     */
    status: ChannelChatUserMessageUpdateStatus;
    /**
     * The ID of the message that was flagged by automod.
     */
    message_id: string;
    /**
     * The body of the message.
     */
    message: ChannelChatUserMessage;
}
