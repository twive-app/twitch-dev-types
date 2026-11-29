/**
 * The type of subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/subscriptions#get-broadcaster-subscriptions
 */
export enum APISubscriptionTier {
    /**
     * Tier 1 (also used for Prime subscriptions).
     */
    Tier1 = "1000",
    /**
     * Tier 2
     */
    Tier2 = "2000",
    /**
     * Tier 3
     */
    Tier3 = "3000",
}
