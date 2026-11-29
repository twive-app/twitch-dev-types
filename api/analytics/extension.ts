import type {APIBaseAnalytics, RESTBaseGetAnalyticsQueryParams} from "./common";
import type {RESTPaginatedResponseBody} from "../common";

/**
 * An item in the list of reports.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics#get-extension-analytics
 */
export interface APIExtensionAnalytics extends APIBaseAnalytics {
    /**
     * An ID that identifies the extension that the report was generated for.
     */
    extension_id: string;
}

/**
 * The query parameters for the *Get Extension Analytics* endpoint.
 *
 * @remarks Gets an analytics report for one or more extensions.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics#get-extension-analytics
 */
export interface RESTGetExtensionAnalyticsQueryParams extends RESTBaseGetAnalyticsQueryParams {
    /**
     * The extension's client ID.
     *
     * @remarks If specified, the response contains a report for the specified extension.
     * If not specified, the response includes a report for each extension that the authenticated user owns.
     */
    extension_id?: string;
}

/**
 * A list of reports.
 *
 * @remarks The reports are returned in no particular order; however, the data within each report is in ascending order
 * by date (newest first).
 * The report contains one row of data per day of the reporting window; the report contains rows for only those days
 * that the extension was used.
 * The array is empty if there are no reports.
 * Extensions that have no data in the reporting window are left out, so a page may contain fewer than first reports,
 * or none, and still contain a cursor.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics#get-extension-analytics
 */
export interface RESTGetExtensionAnalyticsResponseBody extends RESTPaginatedResponseBody<APIExtensionAnalytics> {}
