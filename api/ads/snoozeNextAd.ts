import type {RESTResponseBody} from "../common";

/**
 * Information about the channel's snoozes and next upcoming ad after successfully snoozing.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#snooze-next-ad
 */
export interface APISnoozedNextAd {
    /**
     * The number of snoozes available for the broadcaster.
     */
    snooze_count: number;
    /**
     * The time when the broadcaster will gain an additional snooze, as a Unix timestamp in seconds.
     */
    snooze_refresh_at: number;
    /**
     * The time of the broadcaster's next scheduled ad, as a Unix timestamp in seconds.
     */
    next_ad_at: number;
}

/**
 * The query parameters for the *Snooze Next Ad* endpoint.
 *
 * @remarks Pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#snooze-next-ad
 */
export interface RESTPostSnoozeNextAdQueryParams {
    /**
     * @remarks Provided *broadcaster_id* must match the `user_id` in the authentication token.
     */
    broadcaster_id: string;
}

/**
 * A list that contains information about the channel's snoozes and next upcoming ad after successfully snoozing.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#snooze-next-ad
 */
export interface RESTPostSnoozeNextAdResponseBody extends RESTResponseBody<APISnoozedNextAd> {}
