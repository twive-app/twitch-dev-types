import type {RESTPaginationQueryParams, RESTResponseBody} from "../common";

/**
 * An item in the list of broadcasters that are streaming live and that have installed or activated the extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-live-channels
 */
export interface APIExtensionLiveChannel {
    /**
     * The ID of the broadcaster that is streaming live and has installed or activated the extension.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;
    /**
     * The name of the category or game being streamed.
     */
    game_name: string;
    /**
     * The ID of the category or game being streamed.
     */
    game_id: string;
    /**
     * The title of the broadcaster’s stream. Maybe an empty string if not specified.
     */
    title: string;
}

/**
 * The query parameters for the *Get Extension Live Channels* endpoint.
 *
 * @remarks Gets a list of broadcasters that are streaming live and have installed or activated the extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-live-channels
 */
export interface RESTGetExtensionLiveChannelsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the extension to get.
     *
     * @remarks Returns the list of broadcasters that are live and that have installed or activated this extension.
     */
    extension_id: string;
}

/**
 * The list of broadcasters that are streaming live and that have installed or activated the extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-live-channels
 */
export interface RESTGetExtensionLiveChannelsResponseBody extends RESTResponseBody<APIExtensionLiveChannel> {
    /**
     * This field contains the cursor used to page through the results.
     *
     * @remarks The field is empty if there are no more pages left to page through.
     * Note that this field is a string compared to other endpoints that use a **Pagination** object.
     */
    pagination: string;
}
