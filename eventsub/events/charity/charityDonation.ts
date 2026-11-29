import type {EventBroadcaster, EventUser} from "../common";
import type {CharityAmountData} from "./common";

/**
 * Sends a notification when a user donates to the broadcaster's charity campaign.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-donate
 */
export interface CharityDonationEvent extends EventBroadcaster, EventUser {
    /**
     * An ID that identifies the donation.
     *
     * @remarks The ID is unique across campaigns.
     */
    id: string;
    /**
     * An ID that identifies the charity campaign.
     */
    campaign_id: string;
    /**
     * The charity's name.
     */
    charity_name: string;
    /**
     * A description of the charity.
     */
    charity_description: string;
    /**
     * A URL to an image of the charity's logo.
     *
     * @remarks The image is typically a PNG that's 100px X 100px.
     * If larger, it is recommended to squash the image and present as a square size.
     */
    charity_logo: string;
    /**
     * A URL to the charity's website.
     *
     * @remarks Is an empty string if the charity doesn't have a website.
     */
    charity_website: string;
    /**
     * An object that contains the amount of money that the user donated.
     */
    amount: CharityAmountData;
}
