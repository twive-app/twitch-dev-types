import type {EventBroadcaster} from "../common";
import type {ChannelSharedChatSessionHost} from "./common";

/**
 * The `channel.shared_chat.end` subscription type sends a notification when the channel in *broadcaster_user_id* stops
 * being active in an active shared chat session, either because it left or was removed from the session, or because the
 * session ended.
 *
 * @remarks When the session ends (for example, because the host left), every channel that was active in it receives
 * this notification, the host included.
 * Channels that were only invited don't receive it, and a session that ends before it becomes active sends no
 * notifications.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-end
 */
export interface ChannelSharedChatSessionEndEvent extends EventBroadcaster, ChannelSharedChatSessionHost {
    /**
     * The unique identifier for the shared chat session.
     */
    session_id: string;
}
