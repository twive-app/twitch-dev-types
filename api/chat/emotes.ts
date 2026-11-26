import type {APIImageSet, RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * The background themes that the emote is available in.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-global-emotes
 */
export enum APIEmoteTheme {
    /**
     * The emote image for a light background.
     */
    Light = "light",
    /**
     * The emote image for a dark background.
     */
    Dark = "dark",
}

/**
 * The formats that the emote is available in.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-global-emotes
 */
export enum APIEmoteFormat {
    /**
     * An animated GIF is available for this emote.
     */
    Animated = "animated",
    /**
     * A static PNG file is available for this emote.
     */
    Static = "static",
}

/**
 * The base fields of an emote.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-global-emotes
 */
export interface APIBaseEmote {
    /**
     * An ID that identifies the emote.
     */
    id: string;
    /**
     * The name of the emote.
     *
     * @remarks This is the name that viewers type in the chat window to get the emote to appear.
     */
    name: string;
    /**
     * The formats that the emote is available in.
     *
     * @remarks For example, if the emote is available only as a static PNG, the array contains only static.
     * But if the emote is available as a static PNG and an animated GIF, the array contains static and animated.
     */
    format: APIEmoteFormat[];
    /**
     * The sizes that the emote is available in.
     *
     * @remarks For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0.
     */
    scale: string[];
    /**
     * The background themes that the emote is available in.
     */
    theme_mode: APIEmoteTheme[];
}

/**
 * An item in the list of emotes that the specified broadcaster created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-channel-emotes
 */
export interface APIChannelEmote extends APIBaseEmote {
    /**
     * The image URLs for the emote.
     *
     * @remarks These image URLs always provide a static, non-animated emote image with a light background.
     * You should use the templated URL in the `template` field to fetch the image instead of using these URLs.
     * The sizes are 28px x 28px (`url_1x`), 56px x 56px (`url_2x`) and 112px x 112px (`url_4x`).
     */
    images: APIImageSet;
    /**
     * The subscriber tier at which the emote is unlocked.
     *
     * @remarks This field contains the tier information only if `emote_type` is set to `subscriptions`,
     * otherwise, it's an empty string.
     */
    tier: string;
    /**
     * The type of the emote.
     */
    emote_type: APIEmoteType;
    /**
     * An ID that identifies the emote set that the emote belongs to.
     */
    emote_set_id: string;
}

/**
 * The query parameters for the *Get Channel Emotes* endpoint.
 *
 * @remarks Gets the broadcaster's list of custom emotes.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-channel-emotes
 */
export interface RESTGetChannelEmotesQueryParams {
    /**
     * An ID that identifies the broadcaster whose emotes you want to get.
     */
    broadcaster_id: string;
}

/**
 * The list of emotes that the specified broadcaster created.
 *
 * @remarks If the broadcaster hasn't created custom emotes, the list is empty.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-channel-emotes
 */
export interface RESTGetChannelEmotesResponseBody extends RESTResponseBody<APIChannelEmote> {
    /**
     * A templated URL.
     *
     * @remarks Use the values from the id, format, scale, and theme_mode fields to replace
     * the like-named placeholder strings in the templated URL to create a CDN (Content Delivery Network)
     * URL that you use to fetch the emote. For information about what the template looks like and how to use it to
     * fetch emotes, see {@link https://dev.twitch.tv/docs/chat/send-receive-messages/#cdn-template Emote CDN URL format}.
     * You should use this template instead of using the URLs in the images object.
     */
    template: string;
}

/**
 * An item in the list of global emotes.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-global-emotes
 */
export interface APIGlobalEmote extends APIBaseEmote {
    /**
     * The image URLs for the emote.
     *
     * @remarks These image URLs always provide a static, non-animated emote image with a light background.
     * You should use the templated URL in the `template` field to fetch the image instead of using these URLs.
     * The sizes are 28px x 28px (`url_1x`), 56px x 56px (`url_2x`) and 112px x 112px (`url_4x`).
     */
    images: APIImageSet;
}

/**
 * The list of global emotes.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-global-emotes
 */
export interface RESTGetGlobalEmotesResponseBody extends RESTResponseBody<APIGlobalEmote> {
    /**
     * A templated URL.
     *
     * @remarks Use the values from the id, format, scale, and theme_mode fields to replace
     * the like-named placeholder strings in the templated URL to create a CDN (Content Delivery Network)
     * URL that you use to fetch the emote. For information about what the template looks like and how to use it to
     * fetch emotes, see {@link https://dev.twitch.tv/docs/chat/send-receive-messages/#cdn-template Emote CDN URL format}.
     * You should use this template instead of using the URLs in the images object.
     */
    template: string;
}

/**
 * An item in the list of emotes found in the specified emote sets.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-emote-sets
 */
export interface APIEmoteSet extends APIBaseEmote {
    /**
     * The image URLs for the emote.
     *
     * @remarks These image URLs always provide a static, non-animated emote image with a light background.
     * You should use the templated URL in the `template` field to fetch the image instead of using these URLs.
     * The sizes are 28px x 28px (`url_1x`), 56px x 56px (`url_2x`) and 112px x 112px (`url_4x`).
     */
    images: APIImageSet;
    /**
     * The type of the emote.
     */
    emote_type: APIEmoteType;
    /**
     * An ID that identifies the emote set that the emote belongs to.
     */
    emote_set_id: string;
    /**
     * The ID of the broadcaster who owns the emote.
     */
    owner_id: string;
}

/**
 * The query parameters for the *Get Emote Sets* endpoint.
 *
 * @remarks Gets emotes for one or more specified emote sets.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-emote-sets
 */
export interface RESTGetEmoteSetsQueryParams {
    /**
     * An ID that identifies the emote set to get.
     *
     * @remarks Include this parameter for each emote set you want to get.
     * For example, `emote_set_id=1234&emote_set_id=5678`.
     * You may specify a maximum of 25 IDs.
     * The response contains only the IDs that were found and ignores duplicate IDs.
     * To get emote set IDs, use the {@link https://dev.twitch.tv/docs/api/reference/chat#get-channel-emotes Get Channel
     * Emotes}
     * API.
     */
    emote_set_id: string;
}

/**
 * The list of emotes found in the specified emote sets.
 *
 * @remarks The list is empty if none of the IDs were found.
 * Emotes from the same set are listed together, but the sets aren't in any particular order and may not match the order
 * of the IDs in the request.
 * Each set contains one or more emoticons.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-emote-sets
 */
export interface RESTGetEmoteSetsResponseBody extends RESTResponseBody<APIEmoteSet> {
    /**
     * A templated URL.
     *
     * @remarks Use the values from the id, format, scale, and theme_mode fields to replace
     * the like-named placeholder strings in the templated URL to create a CDN (Content Delivery Network)
     * URL that you use to fetch the emote. For information about what the template looks like and how to use it to
     * fetch emotes, see {@link https://dev.twitch.tv/docs/chat/send-receive-messages/#cdn-template Emote CDN URL format}.
     * You should use this template instead of using the URLs in the images object.
     */
    template: string;
}

/**
 * The type of an emote.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-channel-emotes
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-emote-sets
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-emotes
 */
export enum APIEmoteType {
    /**
     * No emote type was assigned to this emote.
     */
    None = "none",
    /**
     * A Bits tier emote.
     */
    Bitstier = "bitstier",
    /**
     * A follower emote.
     */
    Follower = "follower",
    /**
     * A subscriber emote.
     */
    Subscriptions = "subscriptions",
    /**
     * An emote granted by using channel points.
     */
    ChannelPoints = "channelpoints",
    /**
     * An emote granted to the user through a special event.
     */
    Rewards = "rewards",
    /**
     * An emote granted for participation in a Hype Train.
     */
    Hypetrain = "hypetrain",
    /**
     * An emote granted for linking an Amazon Prime account.
     */
    Prime = "prime",
    /**
     * An emote granted for having Twitch Turbo.
     */
    Turbo = "turbo",
    /**
     * Emoticons supported by Twitch.
     */
    Smilies = "smilies",
    /**
     * An emote accessible by everyone.
     */
    Globals = "globals",
    /**
     * Emotes related to Overwatch League 2019.
     */
    Owl2019 = "owl2019",
    /**
     * Emotes granted by enabling two-factor authentication on an account.
     */
    Twofactor = "twofactor",
    /**
     * Emotes that were granted for only a limited time.
     */
    LimitedTime = "limitedtime",
}

/**
 * An emote that the user has access to.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-emotes
 */
export interface APIUserEmote extends APIBaseEmote {
    /**
     * The type of emote.
     */
    emote_type: APIEmoteType;
    /**
     * An ID that identifies the emote set that the emote belongs to.
     */
    emote_set_id: string;
    /**
     * The ID of the broadcaster who owns the emote.
     */
    owner_id: string;
}

/**
 * The query parameters for the *Get User Emotes* endpoint.
 *
 * @remarks Retrieves emotes available to the user across all channels.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-emotes
 */
export interface RESTGetUserEmotesQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the user.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    user_id: string;
    /**
     * The User ID of a broadcaster you wish to get follower emotes of.
     *
     * @remarks Using this query parameter adds the broadcaster's follower emotes to the first page of results, if the
     * user has access to them, for example, because the user follows the broadcaster.
     * **Note:** The response includes a broadcaster's follower emotes only if you specify that broadcaster in this
     * parameter.
     * Subscribing to the broadcaster doesn't add them.
     */
    broadcaster_id?: string;
}

/**
 * The response body of the *Get User Emotes* endpoint.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-emotes
 */
export interface RESTGetUserEmotesResponseBody extends RESTPaginatedResponseBody<APIUserEmote> {
    /**
     * A templated URL.
     *
     * @remarks Use the values from the id, format, scale, and theme_mode fields to replace
     * the like-named placeholder strings in the templated URL to create a CDN (Content Delivery Network)
     * URL that you use to fetch the emote. For information about what the template looks like and how to use it to
     * fetch emotes, see {@link https://dev.twitch.tv/docs/chat/send-receive-messages/#cdn-template Emote CDN URL format}.
     * You should use this template instead of using the URLs in the images object.
     */
    template: string;
}
