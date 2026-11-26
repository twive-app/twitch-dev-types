import type {APIDateRange} from "../common";

/**
 * A leader of the Bits leaderboard.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-bits-leaderboard
 */
export interface APIBitsLeaderboardUser {
    /**
     * An ID that identifies a user on the leaderboard.
     */
    user_id: string;
    /**
     * The user’s login name.
     */
    user_login: string;
    /**
     * The user’s display name.
     */
    user_name: string;
    /**
     * The user’s position on the leaderboard.
     */
    rank: number;
    /**
     * The number of Bits the user has cheered.
     */
    score: number;
}

/**
 * The Bits leaderboard of the authenticated broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-bits-leaderboard
 */
export interface APIBitsLeaderboard {
    /**
     * The list of leaderboard leaders.
     *
     * @remarks The leaders are returned in rank order by how much they’ve cheered. The array is empty if nobody has
     * cheered bits.
     */
    data: APIBitsLeaderboardUser[];
    /**
     * The reporting window’s start and end dates, in RFC3339 format.
     *
     * @remarks The dates are calculated by using the started_at and period query parameters.
     * If you don’t specify the started_at query parameter, the fields contain empty strings.
     */
    date_range: APIDateRange;
    /**
     * The number of ranked users in `data`.
     *
     * @remarks This is the value in the count query parameter or the total number of entries on the leaderboard,
     * whichever is less.
     */
    total: number;
}

/**
 * The time period over which data is aggregated (uses the PST time zone).
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-bits-leaderboard
 */
export enum RESTGetBitsLeaderboardPeriodQueryParam {
    /**
     * A day spans from 00:00:00 on the day specified in *started_at*^ and runs through 00:00:00 of the next day.
     */
    Day = "day",
    /**
     * A week spans from 00:00:00 on the Monday of the week specified in *started_at* and runs through 00:00:00 of the
     * next Monday.
     */
    Week = "week",
    /**
     * A month spans from 00:00:00 on the first day of the month specified in *started_at* and runs through 00:00:00 of
     * the first day of the next month.
     */
    Month = "month",
    /**
     * A year spans from 00:00:00 on the first day of the year specified in *started_at* and runs through 00:00:00 of the
     * first day of the next year.
     */
    Year = "year",
    /**
     * Default.
     *
     * @remarks The lifetime of the broadcaster's channel.
     */
    All = "all",
}

/**
 * The query parameters for the *Get Bits Leaderboard* endpoint.
 *
 * @remarks Gets the Bits leaderboard for the authenticated broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-bits-leaderboard
 */
export interface RESTGetBitsLeaderboardQueryParams {
    /**
     * The number of results to return.
     *
     * @remarks The minimum count is 1 and the maximum is 100. The default is 10.
     */
    count?: number;
    /**
     * The time period over which data is aggregated (uses the PST time zone).
     */
    period?: RESTGetBitsLeaderboardPeriodQueryParam;
    /**
     * The start date, in RFC3339 format, used for determining the aggregation period.
     *
     * @remarks Specify this parameter only if you specify the *period* query parameter.
     * The start date is ignored if *period* is all.
     * Note that the date is converted to PST before being used, so if you set the start time to `2022-01-01T00:00:00.0Z`
     * and *period* to `month`, the actual reporting period is December 2021, not January 2022.
     * If you want the reporting *period* to be January 2022, you must set the start time to `2022-01-01T08:00:00.0Z`
     * or `2022-01-01T00:00:00.0-08:00`.
     * If your start date uses the '+' offset operator (for example, `2022-01-01T00:00:00.0+05:00`), you must URL encode
     * the start date.
     */
    started_at?: string;
    /**
     * An ID that identifies a user that cheered bits in the channel.
     *
     * @remarks If *count* is greater than 1, the response may include users ranked above and below the specified user.
     * To get the leaderboard’s top leaders, don’t specify a user ID.
     */
    user_id?: string;
}

/**
 * A list of leaderboard leaders.
 *
 * @remarks The leaders are returned in rank order by how much they've cheered.
 * The array is empty if nobody has cheered bits.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-bits-leaderboard
 */
export interface RESTGetBitsLeaderboardResponseBody extends APIBitsLeaderboard {}
