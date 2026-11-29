/**
 * The states that a redemption can be in.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points
 */
export enum ChannelPointsCustomRewardRedemptionStatus {
    /**
     * The state of the redemption is unknown.
     */
    Unknown = "unknown",
    /**
     * The redemption is waiting to be fulfilled.
     */
    Unfulfilled = "unfulfilled",
    /**
     * The redemption was fulfilled.
     */
    Fulfilled = "fulfilled",
    /**
     * The redemption was canceled and the cost was refunded.
     */
    Canceled = "canceled",
}

/**
 * Basic information about the reward that was redeemed, at the time it was redeemed.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-redemption-add
 */
export interface ChannelPointsCustomRewardRedemption {
    /**
     * The reward identifier.
     */
    id: string;
    /**
     * The reward name.
     */
    title: string;
    /**
     * The reward cost.
     */
    cost: number;
    /**
     * The reward description.
     */
    prompt: string;
}

/**
 * Whether a maximum per stream is enabled and what the maximum is.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-add
 */
export interface ChannelPointsCustomRewardMaxPerStream {
    /**
     * Is the setting enabled.
     */
    is_enabled: boolean;
    /**
     * The max per stream limit.
     */
    value: number;
}

/**
 * Whether a maximum per user per stream is enabled and what the maximum is.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-add
 */
export interface ChannelPointsCustomRewardMaxPerUserPerStream {
    /**
     * Is the setting enabled.
     */
    is_enabled: boolean;
    /**
     * The max per user per stream limit.
     */
    value: number;
}

/**
 * Set of custom images of 1x, 2x and 4x sizes for the reward.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-add
 */
export interface ChannelPointsCustomRewardImage {
    /**
     * URL for the image at 1x size.
     */
    url_1x: string;
    /**
     * URL for the image at 2x size.
     */
    url_2x: string;
    /**
     * URL for the image at 4x size.
     */
    url_4x: string;
}

/**
 * Whether a cooldown is enabled and what the cooldown is in seconds.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-add
 */
export interface ChannelPointsCustomRewardGlobalCooldown {
    /**
     * Is the setting enabled.
     */
    is_enabled: boolean;
    /**
     * The cooldown in seconds.
     */
    seconds: number;
}
