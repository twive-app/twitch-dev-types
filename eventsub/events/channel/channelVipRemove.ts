import type {ChannelVIPAddEvent} from "./channelVipAdd";

/**
 * The `channel.vip.remove` subscription type sends a notification when a VIP is removed from the channel, including
 * when the VIP is made a moderator.
 *
 * @remarks Twitch doesn't send this notification when a user's VIP status ends because their account is deleted.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-vip-remove
 */
export interface ChannelVIPRemoveEvent extends ChannelVIPAddEvent {}
