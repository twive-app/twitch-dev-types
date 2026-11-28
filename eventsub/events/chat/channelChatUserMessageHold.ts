import type {EventBroadcaster, EventUser} from "../common";
import type {ChannelChatUserMessage} from "./common";

/**
 * The `channel.chat.user_message_hold` subscription type notifies a user if their message is caught by AutoMod.
 *
 * @remarks If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's
 * chat join limits.
 * This notification isn't sent for every blocked message.
 * No notification is sent when the message contains one of the channel's private blocked terms, or when the user's
 * messages are restricted in the channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-hold
 */
export interface ChannelChatUserMessageHoldEvent extends EventBroadcaster, EventUser {
    /**
     * The ID of the message that was flagged by automod.
     */
    message_id: string;
    /**
     * The body of the message.
     */
    message: ChannelChatUserMessage;
}
