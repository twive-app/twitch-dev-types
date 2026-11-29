import type {CharityAmountData} from "./common";
import type {EventBroadcaster} from "../common";

/**
 * Sends notifications when progress is made towards the campaign's goal or when the broadcaster changes the fundraising
 * goal.
 *
 * @remarks It's possible to receive this event before the Start event.
 * To get donation information, subscribe to the channel.charity_campaign.donate event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-progress
 */
export interface CharityCampaignProgressEvent extends EventBroadcaster {
    /**
     * An ID that identifies the charity campaign.
     */
    id: string;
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
     * An object that contains the current amount of donations that the campaign has received.
     */
    current_amount: CharityAmountData;
    /**
     * An object that contains the campaign's target fundraising goal.
     *
     * @remarks If the broadcaster didn't set a goal, `value` is **0**.
     */
    target_amount: CharityAmountData;
}
