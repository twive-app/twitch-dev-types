import type {RESTGetChannelStreamScheduleResponseBody} from "./schedule";

/**
 * The query parameters for the *Create Channel Stream Schedule Segment* endpoint.
 *
 * @remarks Adds a single or recurring broadcast to the broadcaster's streaming schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#create-channel-stream-schedule-segment
 */
export interface RESTPostChannelStreamScheduleSegmentQueryParams {
    /**
     * The ID of the broadcaster that owns the schedule to add the broadcast segment to.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
}

/**
 * The request body for the *Create Channel Stream Schedule Segment* endpoint.
 *
 * @remarks Adds a single or recurring broadcast to the broadcaster's streaming schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#create-channel-stream-schedule-segment
 */
export interface RESTPostChannelStreamScheduleSegmentRequestBody {
    /**
     * The date and time that the broadcast segment starts.
     *
     * @remarks Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).
     */
    start_time: string;
    /**
     * The time zone where the broadcast takes place.
     *
     * @remarks Specify the time zone using {@link https://www.iana.org/time-zones IANA time zone database} format (for
     * example, America/New_York).
     */
    timezone: string;
    /**
     * The length of time, in minutes, that the broadcast is scheduled to run.
     *
     * @remarks The duration must be in the range 30 through 1380 (23 hours).
     */
    duration: number;
    /**
     * A Boolean value that determines whether the broadcast recurs weekly.
     *
     * @remarks Is **true** if the broadcast recurs weekly.
     * The default is **false**.
     * Only partners and affiliates may add non-recurring broadcasts.
     *
     * @remarks Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring
     * broadcasts.
     */
    is_recurring?: boolean;
    /**
     * The ID of the category that best represents the broadcast's content.
     *
     * @remarks To get the category ID, use the {@link https://dev.twitch.tv/docs/api/reference/search#search-categories
     * Search Categories} endpoint.
     */
    category_id?: string;
    /**
     * The broadcast's title.
     *
     * @remarks The title may contain a maximum of 140 characters.
     */
    title?: string;
}

/**
 * The broadcaster's streaming scheduled.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#create-channel-stream-schedule-segment
 */
export interface RESTPostChannelStreamScheduleSegmentResponseBody extends Omit<RESTGetChannelStreamScheduleResponseBody, "pagination"> {}

/**
 * The query parameters for the *Update Channel Stream Schedule Segment* endpoint.
 *
 * @remarks Updates a scheduled broadcast segment.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#update-channel-stream-schedule-segment
 */
export interface RESTPatchChannelStreamScheduleSegmentQueryParams {
    /**
     * The ID of the broadcaster who owns the broadcast segment to update.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcast segment to update.
     */
    id: string;
}

/**
 * The request body for the *Update Channel Stream Schedule Segment* endpoint.
 *
 * @remarks Updates a scheduled broadcast segment.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#update-channel-stream-schedule-segment
 */
export interface RESTPatchChannelStreamScheduleSegmentRequestBody {
    /**
     * The date and time that the broadcast segment starts.
     *
     * @remarks Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).
     * **NOTE**: Only partners and affiliates may update a broadcast's start time and only for non-recurring segments.
     */
    start_time?: string;
    /**
     * The length of time, in minutes, that the broadcast is scheduled to run.
     *
     * @remarks The duration must be in the range 30 through 1380 (23 hours).
     */
    duration?: number;
    /**
     * The ID of the category that best represents the broadcast's content.
     *
     * @remarks To get the category ID, use the {@link https://dev.twitch.tv/docs/api/reference/search#search-categories
     * Search Categories} endpoint.
     * To remove the segment's category, set this field to an empty string.
     */
    category_id?: string;
    /**
     * The broadcast's title.
     *
     * @remarks The title may contain a maximum of 140 characters.
     */
    title?: string;
    /**
     * A Boolean value that indicates whether the broadcast is canceled.
     *
     * @remarks Set to **true** to cancel the segment.
     * **NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not
     * the specified segment (unless the specified segment is the next segment after the current UTC date and time).
     */
    is_canceled?: boolean;
    /**
     * The time zone where the broadcast takes place.
     *
     * @remarks Specify the time zone using {@link https://www.iana.org/time-zones IANA time zone database} format (for
     * example, America/New_York).
     */
    timezone?: string;
}

/**
 * The broadcaster's streaming scheduled.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#update-channel-stream-schedule-segment
 */
export interface RESTPatchChannelStreamScheduleSegmentResponseBody extends RESTPostChannelStreamScheduleSegmentResponseBody {}

/**
 * The query parameters for the *Delete Channel Stream Schedule Segment* endpoint.
 *
 * @remarks Removes a broadcast segment from the broadcaster's streaming schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#delete-channel-stream-schedule-segment
 */
export interface RESTDeleteChannelStreamScheduleSegmentQueryParams {
    /**
     * The ID of the broadcaster that owns the streaming schedule.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcast segment to remove.
     */
    id: string;
}
