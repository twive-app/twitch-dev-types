import type {CharityCampaignProgressEvent} from "./charityCampaignProgress";

/**
 * Sends a notification when the broadcaster starts a charity campaign, or resumes a charity campaign that they stopped.
 *
 * @remarks A resumed campaign keeps its `id`, and its `current_amount` includes the donations it received before it was
 * stopped.
 * It's possible to receive this event after the Progress event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-start
 */
export interface CharityCampaignStartEvent extends CharityCampaignProgressEvent {
    /**
     * The UTC date and time (in RFC3339 format) of when the broadcaster started the campaign, or most recently resumed
     * it.
     */
    started_at: string;
}
