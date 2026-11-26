import type {RESTResponseBody} from "../common";

/**
 * Channel's stream key.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-key
 */
export interface APIStreamKey {
    /**
     * The channel’s stream key.
     */
    stream_key: string;
}

/**
 * The query parameters for the *Get Stream Key* endpoint.
 *
 * @remarks Gets the channel's stream key.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-key
 */
export interface RESTGetStreamKeyQueryParams {
    /**
     * The ID of the broadcaster that owns the channel.
     *
     * @remarks The ID must match the user ID in the access token.
     */
    broadcaster_id: string;
}

/**
 * A list that contains the channel's stream key.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-key
 */
export interface RESTGetStreamKeyResponseBody extends RESTResponseBody<APIStreamKey> {}
