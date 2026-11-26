import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * Marker that you added.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#create-stream-marker
 */
export interface APICreatedStreamMarker {
    /**
     * An ID that identifies this marker.
     */
    id: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the user created the marker.
     */
    created_at: string;
    /**
     * The relative offset (in seconds) of the marker from the beginning of the stream.
     */
    position_seconds: number;
    /**
     * A description that the user gave the marker to help them remember why they marked the location.
     */
    description: string;
}

/**
 * The request body for the *Create Stream Marker* endpoint.
 *
 * @remarks Adds a marker to a live stream.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#create-stream-marker
 */
export interface RESTPostStreamMarkerRequestBody {
    /**
     * The ID of the broadcaster that's streaming content.
     *
     * @remarks This ID must match the user ID in the access token or the user in the access token must be one of the
     * broadcaster's editors.
     */
    user_id: string;
    /**
     * A short description of the marker to help the user remember why they marked the location.
     *
     * @remarks The maximum length of the description is 140 characters.
     */
    description?: string;
}

/**
 * A list that contains the single marker that you added.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#create-stream-marker
 */
export interface RESTPostStreamMarkerResponseBody extends RESTResponseBody<APICreatedStreamMarker> {}

/**
 * A marker in a video.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-markers
 */
export interface APIStreamMarker {
    /**
     * An ID that identifies this marker.
     */
    id: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the user created the marker.
     */
    created_at: string;
    /**
     * The description that the user gave the marker to help them remember why they marked the location.
     *
     * @remarks Is an empty string if the user didn’t provide one.
     */
    description: string;
    /**
     * The relative offset (in seconds) of the marker from the beginning of the stream.
     */
    position_seconds: number;
    /**
     * A URL that opens the video in Twitch Highlighter.
     */
    URL: string;
}

/**
 * A video that contains markers.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-markers
 */
export interface APIStreamMarkerVideo {
    /**
     * An ID that identifies this video.
     */
    video_id: string;
    /**
     * The list of markers in this video.
     *
     * @remarks The list in ascending order by when the marker was created.
     */
    markers: APIStreamMarker[];
}

/**
 * An item in the list of markers grouped by the user that created the marks.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-markers
 */
export interface APIStreamMarkerList {
    /**
     * The ID of the user that created the marker.
     */
    user_id: string;
    /**
     * The user’s display name.
     */
    user_name: string;
    /**
     * 	The user’s login name.
     */
    user_login: string;
    /**
     * A list of videos that contain markers.
     * @remarks The list contains a single video.
     */
    videos: APIStreamMarkerVideo[];
}

/**
 * The query parameters for the *Get Stream Markers* endpoint.
 *
 * @remarks Gets a list of markers from the user's most recent stream or from the specified VOD/video.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-markers
 */
export interface RESTGetStreamMarkersQueryParams extends RESTPaginationQueryParams {
    /**
     * A user ID.
     *
     * @remarks The request returns the markers from this user's most recent past broadcast (a video of type *archive*);
     * highlights and uploads aren't considered.
     * This ID must match the user ID in the access token or the user in the access token must be one of the
     * broadcaster's editors.
     * This parameter and the *video_id* query parameter are mutually exclusive.
     */
    user_id?: string;
    /**
     * A video on demand (VOD)/video ID.
     *
     * @remarks The request returns the markers from this VOD/video.
     * The user in the access token must own the video or the user must be one of the broadcaster's editors.
     * This parameter and the *user_id* query parameter are mutually exclusive.
     */
    video_id?: string;
}

/**
 * The list of markers grouped by the user that created the marks.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-markers
 */
export interface RESTGetStreamMarkersResponseBody extends RESTPaginatedResponseBody<APIStreamMarkerList> {}
