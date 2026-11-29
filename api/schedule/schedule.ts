import type {RESTPaginationQueryParams} from "../common";

/**
 * The type of content that the broadcaster plans to stream or **null** if not specified.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-stream-schedule
 */
export interface APIChannelStreamScheduleSegmentCategory {
    /**
     * An ID that identifies the category that best represents the content that the broadcaster plans to stream.
     *
     * @remarks For example, the game’s ID if the broadcaster will play a game or the Just Chatting ID if the broadcaster
     * will host a talk show.
     */
    id: string;
    /**
     * The name of the category.
     *
     * @remarks For example, the game’s title if the broadcaster will play a game or Just Chatting if the broadcaster
     * will host a talk show.
     */
    name: string;
}

/**
 * The dates when the broadcaster is on vacation and not streaming.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-stream-schedule
 */
export interface APIChannelStreamScheduleVacation {
    /**
     * The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.
     */
    start_time: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.
     */
    end_time: string;
}

/**
 * A broadcast in the broadcaster's streaming schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-stream-schedule
 */
export interface APIChannelStreamScheduleSegment {
    /**
     * An ID that identifies this broadcast segment.
     */
    id: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the broadcast starts.
     */
    start_time: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the broadcast ends.
     *
     * @remarks Is **null** if the segment doesn't have a duration.
     */
    end_time: string|null;
    /**
     * The broadcast segment’s title.
     */
    title: string;
    /**
     * Indicates whether the broadcaster canceled this segment of a recurring broadcast.
     *
     * @remarks If the broadcaster canceled this segment, this field is set to the same value that’s in the `end_time`
     * field; otherwise, it’s set to **null**.
     */
    canceled_until: string|null;
    /**
     * The type of content that the broadcaster plans to stream or **null** if not specified.
     */
    category: APIChannelStreamScheduleSegmentCategory|null;
    /**
     * A Boolean value that determines whether the broadcast is part of a recurring series that streams at
     * the same time each week or is a one-time broadcast.
     *
     * @remarks Is **true** if the broadcast is part of a recurring series.
     */
    is_recurring: boolean;
}

/**
 * The broadcaster's streaming schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-stream-schedule
 */
export interface APIChannelStreamSchedule {
    /**
     * The list of broadcasts in the broadcaster’s streaming schedule.
     */
    segments: APIChannelStreamScheduleSegment[];
    /**
     * The ID of the broadcaster that owns the broadcast schedule.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;
    /**
     * The broadcaster’s login name.
     */
    broadcaster_login: string;
    /**
     * The dates when the broadcaster is on vacation and not streaming.
     *
     * @remarks Is set to **null** if vacation mode is not enabled.
     */
    vacation: APIChannelStreamScheduleVacation|null;
}

/**
 * The query parameters for the *Get Channel Stream Schedule* endpoint.
 *
 * @remarks Gets the broadcaster's streaming schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-stream-schedule
 */
export interface RESTGetChannelStreamScheduleQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster that owns the streaming schedule you want to get.
     */
    broadcaster_id: string;
    /**
     * The ID of the scheduled segment to return.
     *
     * @remarks To specify more than one segment, include the ID of each segment you want to get.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 100 IDs.
     * The response omits IDs that don't match a segment.
     * If you specify *id*, the request ignores the *first* and *after* query parameters, and the response doesn't
     * include a cursor.
     */
    id?: string;
    /**
     * The UTC date and time that identifies when in the broadcaster's schedule to start returning segments.
     *
     * @remarks The response includes the segments that end after this time, including a segment that's in progress.
     * If not specified, the request uses the current UTC date and time.
     * Specify the date and time in RFC3339 format (for example, `2022-09-01T00:00:00Z`).
     */
    start_time?: string;
    /**
     * Not supported.
     *
     * @deprecated Not supported.
     */
    utc_offset?: number;
}

/**
 * The broadcaster's streaming schedule.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-stream-schedule
 */
export interface RESTGetChannelStreamScheduleResponseBody {
    /**
     * The broadcaster's streaming schedule.
     */
    data: APIChannelStreamSchedule;
    /**
     * The information used to page through the list of results.
     *
     * @remarks The object is empty if there are no more pages left to page through.
     * {@link https://dev.twitch.tv/docs/api/guide/#pagination Read More}
     */
    pagination: {
        /**
         * The cursor used to get the next page of results.
         *
         * @remarks Set the request’s after or before query parameter to this value depending on
         * whether you’re paging forwards or backwards.
         */
        cursor?: string;
    };
}

/**
 * The query parameters for the *Update Channel Stream Schedule* endpoint.
 *
 * @remarks Updates the broadcaster's schedule settings, such as scheduling a vacation.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#update-channel-stream-schedule
 */
export interface RESTPatchChannelStreamScheduleQueryParams {
    /**
     * The ID of the broadcaster whose schedule settings you want to update.
     *
     * @remarks The ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
    /**
     * A Boolean value that indicates whether the broadcaster has scheduled a vacation.
     *
     * @remarks Set to **true** to enable Vacation Mode and add vacation dates, or **false** to cancel a previously
     * scheduled vacation.
     * If you omit this parameter, the request ignores the other vacation parameters and doesn't change the schedule
     * settings.
     */
    is_vacation_enabled?: boolean;
    /**
     * The UTC date and time of when the broadcaster's vacation starts.
     *
     * @remarks Specify the date and time in RFC3339 format (for example, 2021-05-16T00:00:00Z).
     * Required if *is_vacation_enabled* is **true**.
     */
    vacation_start_time?: string;
    /**
     * The UTC date and time of when the broadcaster's vacation ends.
     *
     * @remarks Specify the date and time in RFC3339 format (for example, 2021-05-30T23:59:59Z).
     * The vacation may end no more than 5 years in the future.
     * Required if *is_vacation_enabled* is **true**.
     */
    vacation_end_time?: string;
    /**
     * The time zone that the broadcaster broadcasts from.
     *
     * @remarks Specify the time zone using {@link https://www.iana.org/time-zones IANA time zone database} format (for
     * example, America/New_York).
     * Required if *is_vacation_enabled* is **true**.
     */
    timezone?: string;
}

/**
 * The query parameters for the *Get Channel iCalendar* endpoint.
 *
 * @remarks Gets the broadcaster's streaming schedule as an iCalendar.
 * The response body is not JSON but a text/calendar document.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-icalendar
 */
export interface RESTGetChannelICalendarQueryParams {
    /**
     * The ID of the broadcaster that owns the streaming schedule you want to get.
     */
    broadcaster_id: string;
}
