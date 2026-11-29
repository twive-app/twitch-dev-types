import type {RESTResponseBody} from "../common";
import type {APICreatedClip} from "./clips";

/**
 * The query parameters for the *Create Clip From VOD* endpoint.
 *
 * @remarks Creates a clip from the broadcaster's VOD.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#create-clip-from-vod
 */
export interface RESTPostClipFromVODQueryParams {
    /**
     * The user ID of the editor for the channel you want to create a clip for.
     *
     * @remarks If using the broadcaster's auth token, this is the same as broadcaster_id.
     * This must match the user_id in the user access token.
     */
    editor_id: string;
    /**
     * The user ID for the channel you want to create a clip for.
     */
    broadcaster_id: string;
    /**
     * ID of the VOD the user wants to clip.
     */
    vod_id: string;
    /**
     * The zero-based offset, in seconds, to where the clip should end in the video (VOD).
     *
     * @remarks See this endpoint's description for more information on how to use this parameter.
     */
    vod_offset: number;
    /**
     * The length of the clip, in seconds.
     *
     * @remarks Precision is 0.1.
     * Defaults to 30.
     * Min: 5 seconds, Max: 60 seconds.
     */
    duration?: number;
    /**
     * The title of the clip.
     */
    title: string;
}

/**
 * A list containing the created clip.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#create-clip-from-vod
 */
export interface RESTPostClipFromVODResponseBody extends RESTResponseBody<APICreatedClip> {}
