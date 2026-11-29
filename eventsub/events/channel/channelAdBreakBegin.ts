import type {EventBroadcaster} from "../common";

/**
 * The `channel.ad_break.begin` subscription type sends a notification when a user runs a midroll commercial break,
 * either manually or automatically via ads manager.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-ad-break-begin
 */
export interface ChannelAdBreakBeginEvent extends EventBroadcaster {
    /**
     * The length of the ad break, in seconds.
     *
     * @remarks This can differ from the length that was requested; for example, Twitch shortens a request that's longer
     * than the maximum allowed for the channel.
     */
    duration_seconds: number;
    /**
     * The UTC date and time (in RFC3339 format) of when the ad break began.
     *
     * @remarks This can be several seconds after the ad break was requested, and viewers may start seeing ads later
     * than this time.
     */
    started_at: string;
    /**
     * Indicates if the ad was automatically scheduled via Ads Manager.
     */
    is_automatic: boolean;
    /**
     * The ID of the user that requested the ad.
     *
     * @remarks For automatic ads, this is the ID of the broadcaster.
     * If the ad break was synchronized from another channel during a co-streamed event, this is the ID of the channel
     * that ran the original ad break, and `is_automatic` reflects that ad break.
     */
    requester_user_id: string;
    /**
     * The login of the user that requested the ad.
     */
    requester_user_login: string;
    /**
     * The display name of the user that requested the ad.
     */
    requester_user_name: string;
}
