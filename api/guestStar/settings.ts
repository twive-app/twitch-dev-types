import type {RESTResponseBody} from "../common";

/**
 * This setting determines how the guests within a session should be laid out within the browser source.
 *
 * @remarks Layouts other than the ones listed here are reported as `TILED`.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-channel-guest-star-settings
 */
export enum APIGuestStarGroupLayout {
    /**
     * All live guests are tiled within the browser source with the same size.
     */
    Tiled = "TILED",
    /**
     * All live guests are tiled within the browser source with the same size.
     * If there is an active screen share, it is sized larger than the other guests.
     */
    Screenshare = "SCREENSHARE",
}

/**
 * Channel's Guest Star settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-channel-guest-star-settings
 */
export interface APIGuestStarSettings {
    /**
     * Flag determining if Guest Star moderators can make a guest live once the guest is assigned to a slot.
     */
    is_moderator_send_live_enabled: boolean;
    /**
     * Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1
     * and 6.
     */
    slot_count: number;
    /**
     * Flag determining if Browser Sources subscribed to sessions on this channel should output audio
     */
    is_browser_source_audio_enabled: boolean;
    /**
     * This setting determines how the guests within a session should be laid out within the browser source.
     */
    group_layout: APIGuestStarGroupLayout;
    /**
     * View only token to generate browser source URLs.
     *
     * @remarks Is **null** if the user in *moderator_id* isn't the broadcaster.
     */
    browser_source_token: string|null;
}

/**
 * The query parameters for the *Get Channel Guest Star Settings* endpoint.
 *
 * @remarks Gets the channel settings for configuration of the Guest Star feature for a particular host.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-channel-guest-star-settings
 */
export interface RESTGetChannelGuestStarSettingsQueryParams {
    /**
     * The ID of the broadcaster you want to get guest star settings for.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * A list that contains the channel's Guest Star settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-channel-guest-star-settings
 */
export interface RESTGetChannelGuestStarSettingsResponseBody extends RESTResponseBody<APIGuestStarSettings> {}

/**
 * The query parameters for the *Update Channel Guest Star Settings* endpoint.
 *
 * @remarks Mutates the channel settings for configuration of the Guest Star feature for a particular host.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#update-channel-guest-star-settings
 */
export interface RESTPatchChannelGuestStarSettingsQueryParams {
    /**
     * The ID of the broadcaster you want to update Guest Star settings for.
     */
    broadcaster_id: string;
}

/**
 * The request body for the *Update Channel Guest Star Settings* endpoint.
 *
 * @remarks Mutates the channel settings for configuration of the Guest Star feature for a particular host.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#update-channel-guest-star-settings
 */
export interface RESTPatchChannelGuestStarSettingsRequestBody {
    /**
     * Flag determining if {@link https://help.twitch.tv/s/article/stream-together#settings Guest Star moderators} can
     * make a guest live once the guest is assigned to a slot.
     */
    is_moderator_send_live_enabled?: boolean;
    /**
     * Number of slots the Guest Star call interface will allow the host to add to a call.
     *
     * @remarks Required to be between 1 and 6.
     */
    slot_count?: number;
    /**
     * Flag determining if Browser Sources subscribed to sessions on this channel should output audio.
     */
    is_browser_source_audio_enabled?: boolean;
    /**
     * This setting determines how the guests within a session should be laid out within the browser source.
     */
    group_layout?: APIGuestStarGroupLayout;
    /**
     * Flag determining if Guest Star should regenerate the auth token associated with the channel's browser sources.
     *
     * @remarks Providing a true value for this will immediately invalidate all browser sources previously configured in
     * your streaming software.
     */
    regenerate_browser_sources?: boolean;
}
