import type {ChannelPointsCustomRewardRedemption, ChannelPointsCustomRewardRedemptionStatus} from "./common";
import type {EventBroadcaster, EventUser} from "../common";

/**
 * The `channel.channel_points_custom_reward_redemption.add` subscription type sends a notification when a user redeems
 * a custom channel points reward on the specified channel, including when broadcasters redeem their own rewards.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-redemption-add
 */
export interface ChannelPointsCustomRewardRedemptionAddEvent extends EventBroadcaster, EventUser {
    /**
     * The redemption identifier.
     */
    id: string;
    /**
     * The user input provided.
     *
     * @remarks Empty string if not provided.
     */
    user_input: string;
    /**
     * The redemption's status.
     *
     * @remarks Is **fulfilled** if the reward skips the request queue (the reward's
     * `should_redemptions_skip_request_queue` setting is **true**); otherwise, **unfulfilled**.
     * Possible values are **unknown**, **unfulfilled**, **fulfilled**, and **canceled**.
     */
    status: ChannelPointsCustomRewardRedemptionStatus;
    /**
     * Basic information about the reward that was redeemed, at the time it was redeemed.
     */
    reward: ChannelPointsCustomRewardRedemption;
    /**
     * RFC3339 timestamp of when the reward was redeemed.
     */
    redeemed_at: string;
}
