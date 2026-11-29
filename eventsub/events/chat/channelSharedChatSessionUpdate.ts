import type {ChannelSharedChatSessionBeginEvent} from "./channelSharedChatSessionBegin";

/**
 * The `channel.shared_chat.update` subscription type sends a notification when another channel joins or leaves the
 * active shared chat session the channel is in.
 *
 * @remarks Only channels that are active in the session both before and after the change receive it, including the
 * host.
 * The channel that joined receives channel.shared_chat.begin instead, and the channel that left receives
 * channel.shared_chat.end.
 * Changes that start or end the session, or that affect only invited channels that haven't joined, don't send this
 * notification.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-update
 */
export interface ChannelSharedChatSessionUpdateEvent extends ChannelSharedChatSessionBeginEvent {}
