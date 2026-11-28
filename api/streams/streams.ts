import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of streams.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-streams
 */
export interface APIStream {
    /**
     * An ID that identifies the stream.
     *
     * @remarks You can use this ID later to look up the video on demand (VOD).
     */
    id: string;
    /**
     * The ID of the user that’s broadcasting the stream.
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
     * The ID of the category or game being played.
     */
    game_id: string;
    /**
     * The name of the category or game being played.
     */
    game_name: string;
    /**
     * The type of stream.
     */
    type: "live";
    /**
     * The stream’s title.
     *
     * @remarks Is an empty string if not set.
     */
    title: string;
    /**
     * The tags applied to the stream.
     *
     * @remarks Is **null** if the stream has no tags.
     */
    tags: string[]|null;
    /**
     * The number of users watching the stream.
     */
    viewer_count: number;
    /**
     * The UTC date and time (in RFC3339 format) of when the broadcast began.
     */
    started_at: string;
    /**
     * The language that the stream uses.
     *
     * @remarks This is an ISO 639-1 two-letter language code or other if the stream uses a language not in the list of
     * {@link https://help.twitch.tv/s/article/languages-on-twitch?#streamlang supported stream languages}.
     */
    language: string;
    /**
     * A URL to an image of a frame from the last 5 minutes of the stream.
     *
     * @remarks Replace the width and height placeholders in the URL (`{width}x{height}`) with the size of the image
     * you want, in pixels.
     */
    thumbnail_url: string;
    /**
     * The IDs of the tags applied to the stream.
     *
     * @deprecated February 28, 2023
     */
    tag_ids: string[];
    /**
     * A Boolean value that indicates whether the stream is meant for mature audiences.
     *
     * @deprecated This field is deprecated and returns only **false**.
     */
    is_mature: boolean;
}

/**
 * The type of stream to filter the list of streams by.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-streams
 */
export enum RESTGetStreamsTypeQueryParam {
    /**
     * All streams.
     */
    All = "all",
    /**
     * Live streams.
     */
    Live = "live",
}

/**
 * The query parameters for the *Get Streams* endpoint.
 *
 * @remarks Gets a list of all streams.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-streams
 */
export interface RESTGetStreamsQueryParams extends RESTPaginationQueryParams {
    /**
     * A user ID used to filter the list of streams.
     *
     * @remarks Returns only the streams of those users that are broadcasting.
     * You may specify a maximum of 100 IDs.
     * To specify multiple IDs, include the *user_id* parameter for each user.
     * For example, `&user_id=1234&user_id=5678`.
     */
    user_id?: string;
    /**
     * A user login name used to filter the list of streams.
     *
     * @remarks Returns only the streams of those users that are broadcasting.
     * You may specify a maximum of 100 login names.
     * To specify multiple names, include the *user_login* parameter for each user.
     * For example, `&user_login=foo&user_login=bar`.
     */
    user_login?: string;
    /**
     * A game (category) ID used to filter the list of streams.
     *
     * @remarks Returns only the streams that are broadcasting the game (category).
     * You may specify a maximum of 100 IDs.
     * To specify multiple IDs, include the *game_id* parameter for each game.
     * For example, `&game_id=9876&game_id=5432`.
     */
    game_id?: string;
    /**
     * The type of stream to filter the list of streams by.
     *
     * @remarks The default is *all*.
     * Both values return only live streams.
     */
    type?: RESTGetStreamsTypeQueryParam;
    /**
     * A language code used to filter the list of streams.
     *
     * @remarks Returns only streams that broadcast in the specified language.
     * Specify the language using an ISO 639-1 two-letter language code or *other* if the broadcast uses a language not
     * in the list of {@link https://help.twitch.tv/s/article/languages-on-twitch#streamlang supported stream
     * languages}.
     * You may specify a maximum of 100 language codes.
     * To specify multiple languages, include the *language* parameter for each language.
     * For example, `&language=de&language=fr`.
     */
    language?: string;
}

/**
 * The list of streams.
 *
 * @remarks Streams that Twitch restricts from discovery aren't included, except the user's own stream if you use a user
 * access token, so a page may contain fewer than *first* items even if more pages remain.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-streams
 */
export interface RESTGetStreamsResponseBody extends RESTPaginatedResponseBody<APIStream> {}

/**
 * The query parameters for the *Get Followed Streams* endpoint.
 *
 * @remarks Gets the list of broadcasters that the user follows and that are streaming live.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-followed-streams
 */
export interface RESTGetFollowedStreamsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the user whose list of followed streams you want to get.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    user_id: string;
}

/**
 * The list of live streams of broadcasters that the specified user follows.
 *
 * @remarks The list is in descending order by the number of viewers watching the stream.
 * Because viewers come and go during a stream, it's possible to find duplicate or missing streams in the list as you
 * page through the results.
 * The list is empty if none of the followed broadcasters are streaming live.
 * If the user follows more than 2,000 broadcasters, the list includes only streams from the first 2,000 broadcasters
 * that the user followed.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-followed-streams
 */
export interface RESTGetFollowedStreamsResponseBody extends RESTPaginatedResponseBody<APIStream> {}
