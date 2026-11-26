import type {RESTResponseBody} from "../common";

/**
 * Information related to the channel's ad schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#get-ad-schedule
 */
export interface APIAdSchedule {
    /**
     * The number of snoozes available for the broadcaster.
     */
    snooze_count: number;
    /**
     * The time when the broadcaster will gain an additional snooze, as a Unix timestamp in seconds.
     *
     * @remarks Is 0 if the broadcaster already has the maximum number of snoozes.
     */
    snooze_refresh_at: number;
    /**
     * The time of the broadcaster's next scheduled ad, as a Unix timestamp in seconds.
     *
     * @remarks Is 0 if the channel has no ad scheduled or is not live.
     */
    next_ad_at: number;
    /**
     * The length in seconds of the scheduled upcoming ad break.
     */
    duration: number;
    /**
     * The time of the broadcaster's last ad-break, as a Unix timestamp in seconds.
     *
     * @remarks Is 0 if the channel has not run an ad or is not live.
     */
    last_ad_at: number;
    /**
     * The amount of pre-roll free time remaining for the channel in seconds.
     *
     * @remarks Returns 0 if they are currently not pre-roll free.
     */
    preroll_free_time: number;
}

/**
 * The query parameters for the *Get Ad Schedule* endpoint.
 *
 * @remarks Gets the ad schedule related information, including snooze, when the last ad was run, when the next ad is
 * scheduled, and if the channel is currently in pre-roll free time.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#get-ad-schedule
 */
export interface RESTGetAdScheduleQueryParams {
    /**
     * @remarks Provided *broadcaster_id* must match the `user_id` in the authentication token.
     */
    broadcaster_id: string;
}

/**
 * A list that contains information related to the channel's ad schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#get-ad-schedule
 */
export interface RESTGetAdScheduleResponseBody extends RESTResponseBody<APIAdSchedule> {}
