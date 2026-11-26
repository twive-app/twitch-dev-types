import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";
import type {APICharityAmount} from "./campaign";

/**
 * Donations that users have made to the broadcaster's charity campaign.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign-donations
 */
export interface APICharityCampaignDonation {
    /**
     * An ID that identifies the donation. The ID is unique across campaigns.
     */
    id: string;
    /**
     * An ID that identifies the charity campaign that the donation applies to.
     */
    campaign_id: string;
    /**
     * An ID that identifies a user that donated money to the campaign.
     */
    user_id: string;
    /**
     * The user’s login name.
     */
    user_login: string;
    /**
     * The user’s display name.
     */
    user_name: string;
    /**
     * The amount of money that the user donated.
     */
    amount: APICharityAmount;
}

/**
 * The query parameters for the *Get Charity Campaign Donations* endpoint.
 *
 * @remarks Gets the list of donations that users have made to the broadcaster's active charity campaign.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign-donations
 */
export interface RESTGetCharityCampaignDonationsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster that's currently running a charity campaign.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
}

/**
 * A list that contains the donations that users have made to the broadcaster's charity campaign.
 *
 * @remarks The list is empty if the broadcaster is not currently running a charity campaign; the donation information
 * is not available after the campaign ends.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign-donations
 */
export interface RESTGetCharityCampaignDonationsResponseBody extends RESTPaginatedResponseBody<APICharityCampaignDonation> {}
