import type {EventUser} from "../common";

/**
 * The contribution method used.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-begin
 */
export enum HypeTrainContributionType {
    /**
     * Bits contributions with Cheering and Power-ups.
     */
    Bits = "bits",
    /**
     * Subscription activity like subscribing or gifting subscriptions.
     */
    Subscription = "subscription",
    /**
     * Covers other contribution methods not listed.
     */
    Other = "other",
}

/**
 * The contributor with the most points for a contribution type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-begin
 */
export interface HypeTrainTopContribution extends EventUser {
    /**
     * The contribution method used.
     */
    type: HypeTrainContributionType;
    /**
     * The total points the user contributed with this contribution type.
     *
     * @remarks If `type` is **bits**, `total` is the number of Bits used.
     * If `type` is **subscription**, each subscription (or each month of a multi-month gift) counts as 500, 1000, or
     * 2500 points for a Tier 1, 2, or 3 subscription, and `total` is the sum for all the user's subscriptions and
     * gifted subscriptions.
     * For example, five gifted Tier 1 subscriptions give a `total` of **2500**.
     */
    total: number;
}

/**
 * The most recent contribution towards a Hype Train.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train
 */
export interface HypeTrainLastContribution extends EventUser {
    /**
     * The contribution method used.
     */
    type: HypeTrainContributionType;
    /**
     * The total amount contributed.
     *
     * @remarks If `type` is `bits`, `total` represents the amount of Bits used.
     * If `type` is `subscription`, total is 500, 1000, or 2500 to represent tier 1, 2, or 3 subscriptions,
     * respectively.
     */
    total: number;
}
