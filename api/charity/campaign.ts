import type {RESTResponseBody} from "../common";

/**
 * The current amount of donations that the campaign has received.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign
 */
export interface APICharityAmount {
    /**
     * The monetary amount.
     *
     * @remarks The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents,
     * so if the amount is $5.50 USD, value is set to 550.
     */
    value: number;
    /**
     * The number of decimal places used by the currency.
     * For example, USD uses two decimal places.
     *
     * @remarks Use this number to translate `value` from minor units to major
     * units by using the formula: `value / 10^decimal_places`
     */
    decimal_places: number;
    /**
     * The ISO-4217 three-letter currency code that identifies the type of currency in `value`.
     */
    currency: string;
}

/**
 * Charity campaign that the broadcaster is currently running.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign
 */
export interface APICharityCampaign {
    /**
     * An ID that identifies the charity campaign.
     */
    id: string;
    /**
     * An ID that identifies the broadcaster that’s running the campaign.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s login name.
     */
    broadcaster_login: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;
    /**
     * The charity’s name.
     */
    charity_name: string;
    /**
     * A description of the charity.
     */
    charity_description: string;
    /**
     * A URL to an image of the charity’s logo. 
     * 
     * @remarks The image’s type is PNG and its size is 100px X 100px.
     */
    charity_logo: string;
    /**
     * A URL to the charity’s website.
     */
    charity_website: string;
    /**
     * The current amount of donations that the campaign has received.
     */
    current_amount: APICharityAmount;
    /**
     * The campaign's fundraising goal.
     *
     * @remarks If the broadcaster has not defined a fundraising goal, `value` is 0.
     */
    target_amount: APICharityAmount;
}

/**
 * The query parameters for the *Get Charity Campaign* endpoint.
 *
 * @remarks Gets information about the charity campaign that a broadcaster is running.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign
 */
export interface RESTGetCharityCampaignQueryParams {
    /**
     * The ID of the broadcaster that's currently running a charity campaign.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
}

/**
 * A list that contains the charity campaign that the broadcaster is currently running.
 *
 * @remarks The list is empty if the broadcaster is not running a charity campaign; the campaign information is not
 * available after the campaign ends.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign
 */
export interface RESTGetCharityCampaignResponseBody extends RESTResponseBody<APICharityCampaign> {}
