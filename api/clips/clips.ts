import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * The clip that was created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#create-clip
 */
export interface APICreatedClip {
    /**
     * A URL that you can use to edit the clip’s title, identify the part of the clip to publish, and publish the clip.
     * {@link https://help.twitch.tv/s/article/how-to-use-clips Learn More}
     * 
     * @remarks The URL is valid for up to 24 hours or until the clip is published, whichever comes first.
     */
    edit_url: string;
    /**
     * An ID that uniquely identifies the clip.
     */
    id: string;
}

/**
 * The query parameters for the *Create Clip* endpoint.
 *
 * @remarks Creates a clip from the broadcaster's stream.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#create-clip
 */
export interface RESTPostClipQueryParams {
    /**
     * The ID of the broadcaster whose stream you want to create a clip from.
     */
    broadcaster_id: string;
    /**
     * The title of the clip.
     */
    title?: string;
    /**
     * The length of the clip in seconds.
     *
     * @remarks Possible values range from 5 to 60 inclusively with a precision of 0.1.
     * The default is 30.
     */
    duration?: number;
}

/**
 * A list containing the created clip.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#create-clip
 */
export interface RESTPostClipResponseBody extends RESTResponseBody<APICreatedClip> {}

/**
 * An item in the list of video clips.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips
 */
export interface APIClip {
    /**
     * An ID that uniquely identifies the clip.
     */
    id: string;
    /**
     * A URL to the clip.
     */
    url: string;
    /**
     * A URL that you can use in an iframe to embed the clip
     * (see {@link https://dev.twitch.tv/docs/embed/video-and-clips/ Embedding Video and Clips}).
     */
    embed_url: string;
    /**
     * An ID that identifies the broadcaster that the video was clipped from.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;
    /**
     * An ID that identifies the user that created the clip.
     */
    creator_id: string;
    /**
     * The user’s display name.
     */
    creator_name: string;
    /**
     * An ID that identifies the video that the clip came from.
     *
     * @remarks This field contains an empty string if the video is not available.
     */
    video_id: string;
    /**
     * The ID of the game that was being played when the clip was created.
     */
    game_id: string;
    /**
     * The ISO 639-1 two-letter language code that the broadcaster broadcasts in. For example, *en* for English.
     *
     * @remarks The value is other if the broadcaster uses a language that Twitch doesn’t support.
     */
    language: string;
    /**
     * The title of the clip.
     */
    title: string;
    /**
     * The number of times the clip has been viewed.
     */
    view_count: number;
    /**
     * The date and time of when the clip was created. The date and time is in RFC3339 format.
     */
    created_at: string;
    /**
     * A URL to a thumbnail image of the clip.
     */
    thumbnail_url: string;
    /**
     * The length of the clip, in seconds.
     *
     * @remarks Precision is 0.1.
     */
    duration: number;
    /**
     * The zero-based offset, in seconds, to where the clip starts in the video (VOD).
     *
     * @remarks Is **null** if the video is not available or hasn’t been created yet from the live stream
     * (see `video_id`). There’s a delay between when a clip is created during a broadcast and when the offset is set.
     * During the delay period, `vod_offset` is **null**. The delay is indeterminant but is typically minutes long.
     */
    vod_offset: number|null;
    /**
     * A Boolean value that indicates if the clip is featured or not.
     */
    is_featured: boolean;
}

/**
 * The query parameters for the *Get Clips* endpoint.
 *
 * @remarks Gets one or more video clips that were captured from streams.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips
 */
export interface RESTGetClipsQueryParams extends RESTPaginationQueryParams {
    /**
     * An ID that identifies the broadcaster whose video clips you want to get.
     *
     * @remarks Use this parameter to get clips that were captured from the broadcaster's streams.
     */
    broadcaster_id?: string;
    /**
     * An ID that identifies the game whose clips you want to get.
     *
     * @remarks Use this parameter to get clips that were captured from streams that were playing this game.
     */
    game_id?: string;
    /**
     * An ID that identifies the clip to get.
     *
     * @remarks To specify more than one ID, include this parameter for each clip you want to get.
     * For example, `id=foo&id=bar`.
     * You may specify a maximum of 100 IDs.
     * The API ignores duplicate IDs and IDs that aren't found.
     * If you specify *id*, the API ignores the *started_at*, *ended_at*, *is_featured*, *first*, and *after* query
     * parameters, and the response doesn't include a cursor.
     */
    id?: string;
    /**
     * The start date used to filter clips.
     *
     * @remarks The API returns only clips within the start and end date window.
     * Specify the date and time in RFC3339 format.
     * The API truncates the start and end times to the minute.
     */
    started_at?: string;
    /**
     * The end date used to filter clips.
     *
     * @remarks If not specified, the time window is the start date plus one week.
     * Specify the date and time in RFC3339 format.
     * The API ignores this parameter if you don't specify *started_at*.
     */
    ended_at?: string;
    /**
     * A Boolean value that determines whether the response includes featured clips.
     *
     * @remarks If **true**, returns only clips that are featured.
     * If **false**, returns only clips that aren't featured.
     * All clips are returned if this parameter is not present.
     */
    is_featured?: boolean;
}

/**
 * The list of video clips.
 *
 * @remarks For clips returned by *game_id* or *broadcaster_id*, the list is in descending order by view count.
 * For lists returned by *id*, the order isn't guaranteed to match the order of the input IDs.
 * The list is always empty if the request comes from a region where videos aren't available.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips
 */
export interface RESTGetClipsResponseBody extends RESTPaginatedResponseBody<APIClip> {}
