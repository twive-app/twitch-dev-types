import type {RESTResponseBody} from "../common";

/**
 * The status of your start commercial request.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#start-commercial
 */
export interface APIStartedCommercial {
    /**
     * The length of the commercial, in seconds.
     *
     * @remarks If you requested a commercial that's longer than the channel's maximum ad break length,
     * this is the maximum length.
     */
    length: number;
    /**
     * A message that indicates whether Twitch was able to serve an ad.
     */
    message: string;
    /**
     * The number of seconds you must wait before running another commercial.
     */
    retry_after: number;
}

/**
 * The request body for the *Start Commercial* endpoint.
 *
 * @remarks Starts a commercial on the specified channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#start-commercial
 */
export interface RESTPostCommercialRequestBody {
    /**
     * The ID of the partner or affiliate broadcaster that wants to run the commercial.
     *
     * @remarks This ID must match the user ID found in the OAuth token.
     */
    broadcaster_id: string;
    /**
     * The length of the commercial to run, in seconds.
     *
     * @remarks Twitch tries to serve a commercial that's the requested length, but it may be shorter or longer.
     * If you request a commercial that's longer than the channel's maximum ad break length, the API uses the maximum.
     * For most channels, the maximum is 180 seconds.
     */
    length: number;
}

/**
 * An array that contains a single object with the status of your start commercial request.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads#start-commercial
 */
export interface RESTPostCommercialResponseBody extends RESTResponseBody<APIStartedCommercial> {}
