import type {RESTResponseBody} from "../common";

/**
 * An item in the list of users that are editors for the specified broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-editors
 */
export interface APIChannelEditor {
    /**
     * An ID that uniquely identifies a user with editor permissions.
     */
    user_id: string;
    /**
     * The user’s display name.
     */
    user_name: string;
    /**
     * The date and time, in RFC3339 format, when the user became one of the broadcaster’s editors.
     */
    created_at: string;
}

/**
 * The query parameters for the *Get Channel Editors* endpoint.
 *
 * @remarks Gets the broadcaster's list editors.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-editors
 */
export interface RESTGetChannelEditorsQueryParams {
    /**
     * The ID of the broadcaster that owns the channel.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
}

/**
 * A list of users that are editors for the specified broadcaster.
 *
 * @remarks The list is empty if the broadcaster doesn't have editors.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-editors
 */
export interface RESTGetChannelEditorsResponseBody extends RESTResponseBody<APIChannelEditor> {}
