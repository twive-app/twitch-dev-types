import type {EventBroadcaster, EventUser} from "../common";

/**
 * The states that a redemption can be in.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-custom-power-up-redemption-add
 */
export enum ChannelCustomPowerUpRedemptionAddStatus {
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
 * Basic information about the Custom Power-up that was redeemed, at the time it was redeemed.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-custom-power-up-redemption-add
 */
export interface ChannelCustomPowerUp {
    /**
     * The unique ID for this Custom Power-up.
     */
    id: string;
    /**
     * The user-viewable name of this Custom Power-up.
     */
    title: string;
    /**
     * The amount of Bits required for the Custom Power-up.
     *
     * @remarks No Bits are consumed when broadcasters redeem their own Power-up.
     */
    bits: number;
    /**
     * The creator-provided description for this Power-up.
     */
    prompt: string;
}

/**
 * The `channel.custom_power_up_redemption.add` subscription type sends a notification when a viewer has redeemed a
 * Custom Power-up on the specified channel.
 *
 * @remarks The notification is also sent when broadcasters redeem their own Custom Power-up.
 * They don't spend Bits on their own channel, but `custom_power_up.bits` still shows the Power-up's price.
 * In that case, `user_id` matches `broadcaster_user_id`.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-custom-power-up-redemption-add
 */
export interface ChannelCustomPowerUpRedemptionAddEvent extends EventBroadcaster, EventUser {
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
     * The redemption status.
     *
     * @remarks Custom Power-ups skip the redemption request queue, so this is **fulfilled**.
     */
    status: ChannelCustomPowerUpRedemptionAddStatus;
    /**
     * Basic information about the Custom Power-up that was redeemed, at the time it was redeemed.
     */
    custom_power_up: ChannelCustomPowerUp;
    /**
     * RFC3339 timestamp of when the Custom Power-up was redeemed.
     */
    redeemed_at: string;
}
