import type {CharityCampaignProgressEvent} from "./charityCampaignProgress";

/**
 * Sends a notification when a charity campaign stops, either because the broadcaster stops the campaign (or deletes it
 * while it's running) or because Twitch ends it after the charity is no longer eligible.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-stop
 */
export interface CharityCampaignStopEvent extends CharityCampaignProgressEvent {
    /**
     * The UTC date and time (in RFC3339 format) of when the campaign stopped.
     */
    stopped_at: string;
}
