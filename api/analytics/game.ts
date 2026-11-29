import type {APIBaseAnalytics, RESTBaseGetAnalyticsQueryParams} from "./common";
import type {RESTPaginatedResponseBody} from "../common";

/**
 * An item in the list of reports.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics#get-game-analytics
 */
export interface APIGameAnalytics extends APIBaseAnalytics {
    /**
     * An ID that identifies the game that the report was generated for.
     */
    game_id: string;
}

/**
 * The query parameters for the *Get Game Analytics* endpoint.
 *
 * @remarks Gets an analytics report for one or more games.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics#get-game-analytics
 */
export interface RESTGetGameAnalyticsQueryParams extends RESTBaseGetAnalyticsQueryParams {
    /**
     * The game's ID, which is numeric.
     *
     * @remarks If specified, the response contains a report for the specified game.
     * If not specified, the response includes a report for each of the authenticated user's games.
     */
    game_id?: string;
}

/**
 * A list of reports.
 *
 * @remarks The reports are returned in no particular order; however, the data within each report is in ascending order
 * by date (newest first).
 * The report contains one row of data per day of the reporting window; the report contains rows for only those days
 * that the game was played.
 * A report is available only if the game was broadcast for at least 5 hours over the reporting period.
 * The array is empty if there are no reports.
 * Games that have no data in the reporting window, or whose analytics aren't available, are left out, so a page may
 * contain fewer than first reports, or none, and still contain a cursor.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics#get-game-analytics
 */
export interface RESTGetGameAnalyticsResponseBody extends RESTPaginatedResponseBody<APIGameAnalytics> {}
