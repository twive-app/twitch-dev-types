/**
 * The tier of the subscription.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscribe
 */
export enum ChannelSubscriptionTier {
    /**
     * First level of paid or Prime subscription.
     */
    Tier1 = "1000",
    /**
     * Second level of paid subscription.
     */
    Tier2 = "2000",
    /**
     * Third level of paid subscription.
     */
    Tier3 = "3000",
}
