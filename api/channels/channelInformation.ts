import type {
    APIContentClassificationLabelId,
    APIContentClassificationLabelSettings,
} from "../ccls";
import type {RESTResponseBody} from "../common";

/**
 * Information about the specified channels.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-information
 */
export interface APIChannelInformation {
    /**
     * An ID that uniquely identifies the broadcaster.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s login name.
     */
    broadcaster_login: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;
    /**
     * The broadcaster’s preferred language.
     *
     * @remarks The value is an ISO 639-1 two-letter language code (for example, en for English).
     * The value is set to “other” if the language is not a Twitch supported language.
     */
    broadcaster_language: string;
    /**
     * The name of the game that the broadcaster is playing or last played.
     *
     * @remarks The value is an empty string if the broadcaster has never played a game.
     */
    game_name: string;
    /**
     * An ID that uniquely identifies the game that the broadcaster is playing or last played.
     *
     * @remarks The value is an empty string if the broadcaster has never played a game.
     */
    game_id: string;
    /**
     * The title of the stream that the broadcaster is currently streaming or last streamed.
     *
     * @remarks The value is an empty string if the broadcaster has never streamed.
     */
    title: string;
    /**
     * The value of the broadcaster’s stream delay setting, in seconds.
     *
     * @remarks This field’s value defaults to zero unless
     * 1) the request specifies a user access token,
     * 2) the ID in the broadcaster_id query parameter matches the user ID in the access token, and
     * 3) the broadcaster has partner status, and they set a non-zero stream delay value.
     */
    delay: number;
    /**
     * The tags applied to the channel.
     */
    tags: string[];
    /**
     * The CCLs applied to the channel.
     */
    content_classification_labels: APIContentClassificationLabelId[];
    /**
     * Boolean flag indicating if the channel has branded content.
     */
    is_branded_content: boolean;
}

/**
 * The query parameters for the *Get Channel Information* endpoint.
 *
 * @remarks Gets information about one or more channels.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-information
 */
export interface RESTGetChannelInformationQueryParams {
    /**
     * The ID of the broadcaster whose channel you want to get.
     *
     * @remarks To specify more than one ID, include this parameter for each broadcaster you want to get.
     * For example, `broadcaster_id=1234&broadcaster_id=5678`.
     * You may specify a maximum of 100 IDs.
     * The API ignores duplicate IDs and IDs that are not found.
     */
    broadcaster_id: string;
}

/**
 * A list that contains information about the specified channels.
 *
 * @remarks The list is empty if the specified channels weren't found.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-information
 */
export interface RESTGetChannelInformationResponseBody extends RESTResponseBody<APIChannelInformation> {}

/**
 * The query parameters for the *Modify Channel Information* endpoint.
 *
 * @remarks Updates a channel's properties.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#modify-channel-information
 */
export interface RESTPatchChannelInformationQueryParams {
    /**
     * The ID of the broadcaster whose channel you want to update.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
}

/**
 * The request body for the *Modify Channel Information* endpoint.
 *
 * @remarks Updates a channel's properties.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels#modify-channel-information
 */
export interface RESTPatchChannelInformationRequestBody {
    /**
     * The ID of the game that the user plays.
     *
     * @remarks The game is not updated if the ID isn't a game ID that Twitch recognizes.
     * To unset this field, use "0" or "" (an empty string).
     */
    game_id?: string;
    /**
     * The user's preferred language.
     *
     * @remarks Set the value to an ISO 639-1 two-letter language code (for example, *en* for English).
     * Set to "other" if the user's preferred language is not a Twitch supported language.
     * If the language code isn't a Twitch supported language, the request fails with a 400 Bad Request error.
     */
    broadcaster_language?: string;
    /**
     * The title of the user's stream.
     *
     * @remarks You may not set this field to an empty string.
     */
    title?: string;
    /**
     * The number of seconds you want your broadcast buffered before streaming it live.
     *
     * @remarks The delay helps ensure fairness during competitive play.
     * Only users with Partner status may set this field.
     * The maximum delay is 900 seconds (15 minutes).
     */
    delay?: number;
    /**
     * A list of channel-defined tags to apply to the channel.
     *
     * @remarks To remove all tags from the channel, set tags to an empty array.
     * Tags help identify the content that the channel streams.
     * {@link https://help.twitch.tv/s/article/guide-to-tags Learn More}
     * A channel may specify a maximum of 10 tags.
     * Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special
     * characters.
     */
    tags?: string[];
    /**
     * List of labels that should be set as the Channel's CCLs.
     *
     * @remarks **Note:** To clear CCLs for a channel, set all *is_enabled* for all possible CCLs to **false**
     */
    content_classification_labels?: APIContentClassificationLabelSettings[];
    /**
     * Boolean flag indicating if the channel has branded content.
     */
    is_branded_content?: boolean;
}
