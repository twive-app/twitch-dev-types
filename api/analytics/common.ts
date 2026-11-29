import type {APIDateRange, RESTPaginationQueryParams} from "../common";

/**
 * The type of report.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics
 */
export enum APIAnalyticsType {
    /**
     * The overview report (version 2).
     */
    OverviewV2 = "overview_v2",
}

/**
 * The base fields of an analytics report.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics
 */
export interface APIBaseAnalytics {
    /**
     * The URL that you use to download the report.
     *
     * @remarks The URL is valid for 5 minutes.
     */
    URL: string;
    /**
     * The type of report.
     */
    type: APIAnalyticsType;
    /**
     * The earliest and latest dates that the report contains data for, in RFC3339 format.
     *
     * @remarks These dates can differ from the reporting window that you requested.
     */
    date_range: APIDateRange;
}

/**
 * The query parameters shared by the analytics endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics
 */
export interface RESTBaseGetAnalyticsQueryParams extends RESTPaginationQueryParams {
    /**
     * The type of analytics report to get.
     */
    type?: APIAnalyticsType;
    /**
     * The reporting window's start date, in RFC3339 format.
     *
     * @remarks Set the time portion to zeroes (for example, `2021-10-22T00:00:00Z`).
     * The start date must be on or after January 31, 2018.
     * If you specify an earlier date, the API ignores it and uses January 31, 2018.
     * If you specify a start date, you must specify an end date.
     * If you don't specify a start and end date, the report includes all available data since January 31, 2018.
     * The report contains one row of data for each day in the reporting window.
     */
    started_at?: string;
    /**
     * The reporting window's end date, in RFC3339 format.
     *
     * @remarks Set the time portion to zeroes (for example, `2021-10-22T00:00:00Z`).
     * The report is inclusive of the end date.
     * Specify an end date only if you provide a start date.
     * Because it can take up to two days for the data to be available, you should specify an end date that's earlier
     * than today minus one to two days.
     * If you specify an end date that's later than yesterday (UTC), the API ignores it and uses yesterday's date.
     */
    ended_at?: string;
}
