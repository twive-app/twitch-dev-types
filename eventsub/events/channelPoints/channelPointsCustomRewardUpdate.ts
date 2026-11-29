import type {ChannelPointsCustomRewardAddEvent} from "./channelPointsCustomRewardAdd";

/**
 * The `channel.channel_points_custom_reward.update` subscription type sends a notification when a custom channel points
 * reward is updated for the specified channel.
 *
 * @remarks A notification is sent when: The reward is updated, including when it's paused or unpaused, or when a new
 * custom image is uploaded for it.
 * A viewer redeems the reward, and it has `max_per_stream` or `global_cooldown` enabled.
 * The broadcaster's stream starts, for each reward that has `max_per_stream` enabled and is in stock.
 * The broadcaster's stream ends, for each reward that has `max_per_stream` enabled.
 * Each notification contains the reward's complete current settings and state, not only the values that changed.
 * No notification is sent when a cooldown expires.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-update
 */
export interface ChannelPointsCustomRewardUpdateEvent extends ChannelPointsCustomRewardAddEvent {}
