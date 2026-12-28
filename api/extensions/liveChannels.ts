import type {RESTPaginationQueryParams, RESTResponseBody} from "../common";

/**
 * An item in the list of broadcasters that are streaming live and that have activated the extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-live-channels
 */
export interface APIExtensionLiveChannel {
    /**
     * The ID of the broadcaster that is streaming live and has activated the extension.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s display name.
     *
     * @remarks May be an empty string if the broadcaster's information isn't available.
     */
    broadcaster_name: string;
    /**
     * The name of the category or game being streamed.
     *
     * @remarks If `game_id` is an empty string, this name may not match the category's official name.
     */
    game_name: string;
    /**
     * The ID of the category or game being streamed.
     *
     * @remarks May be an empty string if the category can't be identified.
     */
    game_id: string;
    /**
     * The title of the broadcaster’s stream.
     *
     * @remarks May be an empty string if not specified.
     */
    title: string;
}

/**
 * The query parameters for the *Get Extension Live Channels* endpoint.
 *
 * @remarks Gets a list of broadcasters that are streaming live and have activated the released version of the
 * extension.
 * Broadcasters that installed the extension but haven't activated it aren't included.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-live-channels
 */
export interface RESTGetExtensionLiveChannelsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the extension to get.
     *
     * @remarks Returns the list of broadcasters that are live and that have activated this extension.
     */
    extension_id: string;
}

/**
 * The list of broadcasters that are streaming live and that have activated the extension.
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
