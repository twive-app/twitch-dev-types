import type {EventBroadcaster} from "../common";
import type {ChannelSharedChatSessionHost} from "./common";

/**
 * The `channel.shared_chat.begin` subscription type sends a notification when the channel in the subscription condition
 * becomes active in an active shared chat session: when the session it hosts starts, or when it joins a session,
 * including the join that starts the session.
 *
 * @remarks Channels that are already active in the session aren't notified when another channel joins; they receive a
 * channel.shared_chat.update notification instead.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-begin
 */
export interface ChannelSharedChatSessionBeginEvent extends EventBroadcaster, ChannelSharedChatSessionHost {
    /**
     * The unique identifier for the shared chat session.
     */
    session_id: string;
    /**
     * The list of channels that are active in the session, including the host and the channel in the subscription
     * condition.
     *
     * @remarks Channels that were invited but haven't joined, or that left the session, aren't included.
     */
    participants: EventBroadcaster[];
}
