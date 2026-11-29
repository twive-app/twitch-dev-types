import type {ChannelPointsCustomRewardRedemptionAddEvent} from "./channelPointsCustomRewardRedemptionAdd";

/**
 * The `channel.channel_points_custom_reward_redemption.update` subscription type sends a notification when the status
 * of a redemption of a channel points custom reward changes on the specified channel, for example when the redemption
 * is marked as **fulfilled** or **canceled**.
 *
 * @remarks Changing the status of several redemptions at once sends one notification per redemption.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-redemption-update
 */
export interface ChannelPointsCustomRewardRedemptionUpdateEvent extends ChannelPointsCustomRewardRedemptionAddEvent {}
