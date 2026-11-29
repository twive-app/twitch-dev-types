import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "./common";

/**
 * The video's type.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
 */
export enum APIVideoType {
    /**
     * An on-demand video (VOD) of one of the broadcaster's past streams.
     */
    Archive = "archive",
    /**
     * A highlight reel of one of the broadcaster's past streams.
     */
    Highlight = "highlight",
    /**
     * A video that the broadcaster uploaded to their video library.
     */
    Upload = "upload",
    /**
     * A past Premiere.
     *
     * @remarks Returned only when you get videos by *id*.
     */
    PastPremiere = "past_premiere",
    /**
     * A video uploaded for a Premiere.
     *
     * @remarks Returned only when you get videos by *id*.
     */
    PremiereUpload = "premiere_upload",
}

/**
 * The segments that Twitch Audio Recognition muted; otherwise, **null**.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
 */
export interface APIVideoMutedSegment {
    /**
     * The duration of the muted segment, in seconds.
     */
    duration: number;
    /**
     * The offset, in seconds, from the beginning of the video to where the muted segment begins.
     */
    offset: number;
}

/**
 * An item in the list of published videos that match the filter criteria.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
 */
export interface APIVideo {
    /**
     * An ID that identifies the video.
     */
    id: string;
    /**
     * The ID of the stream that the video originated from if the video's type is "archive;" otherwise, **null**.
     */
    stream_id: string|null;
    /**
     * The ID of the broadcaster that owns the video.
     */
    user_id: string;
    /**
     * The broadcaster’s login name.
     */
    user_login: string;
    /**
     * The broadcaster’s display name.
     */
    user_name: string;
    /**
     * The video's title.
     */
    title: string;
    /**
     * The video's description.
     */
    description: string;
    /**
     * The date and time, in UTC, of when the video was created. The timestamp is in RFC3339 format.
     */
    created_at: string;
    /**
     * The date and time, in UTC, of when the video was published. The timestamp is in RFC3339 format.
     */
    published_at: string|null;
    /**
     * The video's URL.
     */
    url: string;
    /**
     * A URL to a thumbnail image of the video.
     *
     * @remarks Before using the URL, you must replace the `%{width}` and `%{height}` placeholders with the width
     * and height of the thumbnail you want returned. Due to current limitations, `${width}` must be 320 and `${height}`
     * must be 180.
     */
    thumbnail_url: string;
    /**
     * The video's viewable state.
     *
     * @remarks Always set to **public**.
     */
    viewable: string;
    /**
     * The number of times that users have watched the video.
     */
    view_count: number;
    /**
     * The ISO 639-1 two-letter language code that the video was broadcast in.
     * For example, the language code is DE if the video was broadcast in German.
     *
     * @remarks The language value is "other" if the video was broadcast in a language not in the list of supported
     * languages.
     */
    language: string;
    /**
     * The video's type.
     */
    type: APIVideoType;
    /**
     * The video's length in ISO 8601 duration format. For example, 3m21s represents 3 minutes, 21 seconds.
     */
    duration: string;
    /**
     * The segments that Twitch Audio Recognition muted; otherwise, **null**.
     */
    muted_segments: APIVideoMutedSegment[]|null;
}

/**
 * The order to sort the returned videos in.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
 */
export enum RESTGetVideosSortQueryParam {
    /**
     * Sort the results in descending order by when they were created (i.e., latest video first).
     */
    Time = "time",
    /**
     * Sort the results in descending order by biggest gains in viewership (i.e., highest trending video first).
     */
    Trending = "trending",
    /**
     * Sort the results in descending order by most views (i.e., highest number of views first).
     */
    Views = "views",
}

/**
 * A filter used to filter the list of videos by when they were created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
 */
export enum RESTGetVideosPeriodQueryParam {
    /**
     * Videos published in all periods.
     *
     * @remarks This is the default value.
     */
    All = "all",
    /**
     * Videos published in the last day.
     */
    Day = "day",
    /**
     * Videos published in the last week.
     */
    Week = "week",
    /**
     * Videos published in the last month.
     */
    Month = "month",
}

/**
 * The query parameters for the *Get Videos* endpoint.
 *
 * @remarks Gets information about one or more published videos.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
 */
export interface RESTGetVideosQueryParams extends RESTPaginationQueryParams {
    /**
     * A list of IDs that identify the videos you want to get.
     *
     * @remarks To get more than one video, include this parameter for each video you want to get.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 100 IDs.
     * The endpoint ignores duplicate IDs and IDs that weren't found.
     * The *id*, *user_id*, and *game_id* parameters are mutually exclusive.
     */
    id?: string;
    /**
     * The ID of the user whose list of videos you want to get.
     *
     * @remarks The *id*, *user_id*, and *game_id* parameters are mutually exclusive.
     */
    user_id?: string;
    /**
     * A category or game ID.
     *
     * @remarks The response contains a maximum of 500 videos that show this content.
     * To get category/game IDs, use the {@link https://dev.twitch.tv/docs/api/reference/search#search-categories Search
     * Categories} endpoint.
     * The *id*, *user_id*, and *game_id* parameters are mutually exclusive.
     */
    game_id?: string;
    /**
     * A filter used to filter the list of videos by the language that the video owner broadcasts in.
     *
     * @remarks For example, to get videos that were broadcast in German, set this parameter to the ISO 639-1 two-letter
     * code for German (i.e., DE).
     * For a list of supported languages, see {@link https://help.twitch.tv/s/article/languages-on-twitch#streamlang
     * Supported Stream Language}.
     * If the language is not supported, use "other".
     * To filter by more than one language, separate the codes with commas (for example, de,en).
     * Specify this parameter only if you specify the *game_id* or *user_id* query parameter.
     * If you specify *game_id* but not *language*, the API filters by the first language in the request's
     * Accept-Language header, if the request includes one.
     */
    language?: string;
    /**
     * A filter used to filter the list of videos by when they were created.
     *
     * @remarks For example, videos created in the last week.
     * The default is *all*.
     */
    period?: RESTGetVideosPeriodQueryParam;
    /**
     * The order to sort the returned videos in.
     *
     * @remarks The default is *time*.
     * If you specify *user_id*, the API sorts by when the videos were published, or by when they were created if they
     * weren't published.
     */
    sort?: RESTGetVideosSortQueryParam;
    /**
     * A filter used to filter the list of videos by the video's type.
     *
     * @remarks The default is *all*.
     */
    type?: APIVideoType.Archive|APIVideoType.Highlight|APIVideoType.Upload|"all";
}

/**
 * The list of published videos that match the filter criteria.
 *
 * @remarks The list is always empty if the request comes from a region where videos aren't available.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
 */
export interface RESTGetVideosResponseBody extends RESTPaginatedResponseBody<APIVideo> {}

/**
 * The query parameters for the *Delete Videos* endpoint.
 *
 * @remarks Deletes one or more videos.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#delete-videos
 */
export interface RESTDeleteVideoQueryParams {
    /**
     * The list of videos to delete.
     *
     * @remarks To specify more than one video, include the *id* parameter for each video to delete.
     * For example, `id=1234&id=5678`.
     * You can delete a maximum of 5 videos per request.
     * If any ID doesn't identify a video that the user has permission to delete, none of the videos are deleted.
     */
    id: string;
}

/**
 * The list of IDs of the videos that were deleted.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos#delete-videos
 */
export interface RESTDeleteVideoResponseBody extends RESTResponseBody<string> {}
