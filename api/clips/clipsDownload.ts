import type {RESTResponseBody} from "../common";

/**
 * An item in the list of clips and their download URLs.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips-download
 */
export interface APIClipDownload {
    /**
     * An ID that uniquely identifies the clip.
     */
    clip_id: string;
    /**
     * The landscape URL to download the clip.
     *
     * @remarks This field is `null` if the URL is not available.
     */
    landscape_download_url: string|null;
    /**
     * The portrait URL to download the clip.
     *
     * @remarks This field is `null` if the URL is not available.
     */
    portrait_download_url: string|null;
}

/**
 * The query parameters for the *Get Clips Download* endpoint.
 *
 * @remarks Provides URLs to download the video file(s) for the specified clips.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips-download
 */
export interface RESTGetClipDownloadQueryParams {
    /**
     * The User ID of the editor for the channel you want to download a clip for.
     *
     * @remarks If using the broadcaster's auth token, this is the same as *broadcaster_id*.
     * This must match the `user_id` in the user access token.
     */
    editor_id: string;
    /**
     * The ID of the broadcaster you want to download clips for.
     */
    broadcaster_id: string;
    /**
     * The ID that identifies the clip you want to download.
     *
     * @remarks Include this parameter for each clip you want to download, up to a maximum of 10 clips.
     * For example,
     * `clip_id=SleepyGiftedPeppermintNerfRedBlaster-KbkBXYt3lOk3jy8-&clip_id=WimpyAltruisticKleeKeyboardCat-EiY5yMrEwZ4i4gwC`.
     */
    clip_id: string;
}

/**
 * List of clips and their download URLs.
 *
 * @remarks Clips that weren't found, that the editor may not access, or that belong to a different broadcaster are left
 * out of the list.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips-download
 */
export interface RESTGetClipDownloadResponseBody extends RESTResponseBody<APIClipDownload> {}
