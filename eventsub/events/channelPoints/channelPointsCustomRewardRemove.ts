import type {ChannelPointsCustomRewardAddEvent} from "./channelPointsCustomRewardAdd";

/**
 * The `channel.channel_points_custom_reward.remove` subscription type sends a notification when a custom channel points
 * reward has been removed from the specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-remove
 */
export interface ChannelPointsCustomRewardRemoveEvent extends ChannelPointsCustomRewardAddEvent {}
