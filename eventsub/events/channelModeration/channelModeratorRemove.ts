import type {ChannelModeratorAddEvent} from "./channelModeratorAdd";

/**
 * The `channel.moderator.remove` subscription type sends a notification when a user has moderator privileges removed on
 * a specified channel.
 *
 * @remarks This includes moderators who remove their own moderator status, moderators that the broadcaster bans or puts
 * in a timeout, and moderators who are made a VIP.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderator-remove
 */
export interface ChannelModeratorRemoveEvent extends ChannelModeratorAddEvent {}
