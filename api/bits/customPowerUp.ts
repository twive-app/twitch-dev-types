import type {
    APIGlobalCooldownSetting, APIImageSet, APIMaxPerStreamSetting, APIMaxPerUserPerStreamSetting, RESTResponseBody,
} from "../common";

/**
 * An item in the list of Custom Power-ups.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-custom-power-up
 */
export interface APICustomPowerUp {
    /**
     * The ID that uniquely identifies the broadcaster.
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
     * The ID that uniquely identifies this custom Power-up.
     */
    id: string;
    /**
     * The title of the custom Power-up.
     */
    title: string;
    /**
     * The prompt shown to the viewer when they redeem the custom Power-up if user input is required
     * (see the `is_user_input_required` field).
     */
    prompt: string;
    /**
     * The amount of Bits for the custom Power-up.
     */
    bits: number;
    /**
     * A set of custom images for the custom Power-up.
     *
     * @remarks This field is **null** if the broadcaster didn’t upload images.
     */
    image: APIImageSet|null;
    /**
     * A set of default images for the custom Power-up.
     */
    default_image: APIImageSet;
    /**
     * The background color to use for the custom Power-up.
     *
     * @remarks The color is in Hex format (for example, #00E5CB).
     */
    background_color: string;
    /**
     * A Boolean value that determines whether the custom Power-up is enabled.
     *
     * @remarks Is **true** if enabled; otherwise, **false**.
     * Disabled custom Power-ups aren’t shown to the user.
     */
    is_enabled: boolean;
    /**
     * A Boolean value that determines whether the user must enter information when redeeming the custom Power-up.
     *
     * @remarks Is **true** if the user is prompted.
     */
    is_user_input_required: boolean;
    /**
     * The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.
     */
    max_per_stream_setting: APIMaxPerStreamSetting;
    /**
     * The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per
     * live stream.
     */
    max_per_user_per_stream_setting: APIMaxPerUserPerStreamSetting;
    /**
     * The settings used to determine whether to apply a cooldown period between redemptions and the length of the
     * cooldown.
     */
    global_cooldown_setting: APIGlobalCooldownSetting;
    /**
     * A Boolean value that determines whether the custom Power-up is currently paused.
     *
     * @remarks Is **true** if the custom Power-up is paused.
     * Viewers can’t redeem paused custom Power-ups.
     */
    is_paused: boolean;
    /**
     * A Boolean value that determines whether the custom Power-up is currently in stock.
     *
     * @remarks Is **true** if the custom Power-up is in stock.
     * Viewers can’t redeem out of stock custom Power-ups.
     */
    is_in_stock: boolean;
    /**
     * The number of redemptions redeemed during the current live stream.
     *
     * @remarks The number counts against the `max_per_stream_setting` limit.
     * This field is **null** if the broadcaster’s stream isn’t live or `max_per_stream_setting` isn’t enabled.
     */
    redemptions_redeemed_current_stream: number|null;
    /**
     * The timestamp of when the cooldown period expires.
     *
     * @remarks Is **null** if the custom Power-up isn’t in a cooldown state.
     * See the `global_cooldown_setting` field.
     */
    cooldown_expires_at: string|null;
}

/**
 * The query parameters for the *Get Custom Power-up* endpoint.
 *
 * @remarks Gets a list of custom Power-ups that the specified broadcaster created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-custom-power-up
 */
export interface RESTGetCustomPowerUpQueryParams {
    /**
     * The ID of the broadcaster whose Custom Power-ups you want to get.
     *
     * @remarks If you use a user access token, this ID must match the user ID in the token.
     */
    broadcaster_id: string;
    /**
     * A list of IDs to filter the Power-ups by.
     *
     * @remarks To specify more than one ID, include this parameter for each Power-up you want to get.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 50 IDs.
     * Duplicate IDs are ignored.
     * The response contains only the IDs that were found.
     * If none of the IDs were found, the response is 404 Not Found.
     */
    id?: string;
    /**
     * A Boolean value that determines whether the response contains only the Custom Power-ups that the app may manage.
     *
     * @remarks The app is identified by the ID in the Client-Id header.
     * Set to **true** to get only the Custom Power-ups that the app may manage.
     * The default is **false**.
     */
    only_manageable_rewards?: boolean;
}

/**
 * A list of Custom Power-ups.
 *
 * @remarks The list is in ascending order by `id`.
 * If the broadcaster hasn't created Custom Power-ups, the list is empty.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-custom-power-up
 */
export interface RESTGetCustomPowerUpResponseBody extends RESTResponseBody<APICustomPowerUp> {}

/**
 * The query parameters for the *Create Custom Power-up* endpoint.
 *
 * @remarks Creates a Custom Power-up in the broadcaster's channel.
 * Custom Power-ups are available on channels of monetized streamers.
 * Viewers redeem Custom Power-ups from the Power-ups and Rewards menu on a channel using Bits.
 * A channel may offer a maximum of 50 Custom Power-ups, which includes both enabled and disabled Power-ups.
 * Currently in **open beta**.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#create-custom-power-up
 */
export interface RESTPostCustomPowerUpQueryParams {
    /**
     * The ID of the broadcaster to add the Custom Power-up to.
     *
     * @remarks If you use a user access token, this ID must match the user ID in the token.
     */
    broadcaster_id: string;
}

/**
 * The request body for the *Create Custom Power-up* endpoint.
 *
 * @remarks Creates a Custom Power-up in the broadcaster's channel.
 * Currently in **open beta**.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#create-custom-power-up
 */
export interface RESTPostCustomPowerUpRequestBody {
    /**
     * The Custom Power-up's title.
     *
     * @remarks The title may contain a maximum of 45 characters and it must be unique (case-insensitive) amongst all
     * of the broadcaster's Custom Power-ups.
     */
    title: string;
    /**
     * The number of Bits a viewer uses to redeem the Custom Power-up.
     *
     * @remarks The minimum is 10 and the maximum is 10,000.
     */
    bits: number;
    /**
     * The prompt shown to the viewer when they redeem the Custom Power-up.
     *
     * @remarks Specify a prompt if `is_user_input_required` is **true**.
     * The prompt is limited to a maximum of 200 characters.
     */
    prompt?: string;
    /**
     * A Boolean value that determines whether the Custom Power-up is enabled.
     *
     * @remarks Viewers see only enabled Custom Power-ups.
     * The default is **true**.
     */
    is_enabled?: boolean;
    /**
     * The background color to use for the Custom Power-up.
     *
     * @remarks Specify the color using Hex format (for example, #9147FF).
     * If you don't specify a color, one is chosen at random.
     */
    background_color?: string;
    /**
     * A Boolean value that determines whether the user needs to enter information when redeeming the Custom Power-up.
     *
     * @remarks See the `prompt` field.
     * The default is **false**.
     */
    is_user_input_required?: boolean;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream
     * (see the `max_per_stream` field).
     *
     * @remarks The default is **false**.
     */
    is_max_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per live stream.
     *
     * @remarks Applied only if `is_max_per_stream_enabled` is **true**.
     * The minimum value is 1.
     */
    max_per_stream?: number;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per live
     * stream (see the `max_per_user_per_stream` field).
     *
     * @remarks The default is **false**.
     */
    is_max_per_user_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per user per live stream.
     *
     * @remarks Applied only if `is_max_per_user_per_stream_enabled` is **true**.
     * The minimum value is 1.
     */
    max_per_user_per_stream?: number;
    /**
     * A Boolean value that determines whether to apply a cooldown period between redemptions (see the
     * `global_cooldown_seconds` field for the duration of the cooldown period).
     *
     * @remarks The default is **false**.
     */
    is_global_cooldown_enabled?: boolean;
    /**
     * The cooldown period, in seconds.
     *
     * @remarks Applied only if the `is_global_cooldown_enabled` field is **true**.
     * The minimum value is 1 and the maximum value is 604,800 (7 days).
     * The Creator Dashboard shows cooldowns in whole minutes, so a cooldown under 60 seconds appears there as
     * 0 minutes.
     */
    global_cooldown_seconds?: number;
}

/**
 * A list that contains the Custom Power-up you created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#create-custom-power-up
 */
export interface RESTPostCustomPowerUpResponseBody extends RESTResponseBody<APICustomPowerUp> {}

/**
 * The query parameters for the *Update Custom Power-up* endpoint.
 *
 * @remarks Updates a Custom Power-up.
 * The app used to create the Custom Power-up is the only app that may update it.
 * The body of the request should contain only the fields you're updating.
 * Currently in **open beta**.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#update-custom-power-up
 */
export interface RESTPatchCustomPowerUpQueryParams {
    /**
     * The ID of the broadcaster that's updating the Custom Power-up.
     *
     * @remarks If you use a user access token, this ID must match the user ID in the token.
     */
    broadcaster_id: string;
    /**
     * The ID of the Custom Power-up to update.
     */
    id: string;
}

/**
 * The request body for the *Update Custom Power-up* endpoint.
 *
 * @remarks Updates a Custom Power-up.
 * The body of the request should contain only the fields you're updating.
 * Currently in **open beta**.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#update-custom-power-up
 */
export interface RESTPatchCustomPowerUpRequestBody {
    /**
     * A Boolean value that determines whether the Custom Power-up is paused.
     *
     * @remarks Is **true** if the Custom Power-up is paused.
     * Viewers can't redeem paused Custom Power-ups.
     */
    is_paused?: boolean;
    /**
     * The Custom Power-up's title.
     *
     * @remarks The title may contain a maximum of 45 characters and it must be unique (case-insensitive) amongst all
     * of the broadcaster's Custom Power-ups.
     */
    title?: string;
    /**
     * The number of Bits a viewer uses to redeem the Custom Power-up.
     *
     * @remarks The minimum is 10 and the maximum is 10,000.
     */
    bits?: number;
    /**
     * The prompt shown to the viewer when they redeem the Custom Power-up.
     *
     * @remarks Specify a prompt if `is_user_input_required` is **true**.
     * The prompt is limited to a maximum of 200 characters.
     */
    prompt?: string;
    /**
     * A Boolean value that determines whether the Custom Power-up is enabled.
     *
     * @remarks Viewers see only enabled Custom Power-ups.
     */
    is_enabled?: boolean;
    /**
     * The background color to use for the Custom Power-up.
     *
     * @remarks Specify the color using Hex format (for example, #9147FF).
     */
    background_color?: string;
    /**
     * A Boolean value that determines whether users must enter information to redeem the Custom Power-up.
     *
     * @remarks Set to **true** if user input is required.
     * See the `prompt` field.
     */
    is_user_input_required?: boolean;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream
     * (see the `max_per_stream` field).
     *
     * @remarks The `max_per_stream` field is required if this is **true**.
     */
    is_max_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per live stream.
     *
     * @remarks Applied only if `is_max_per_stream_enabled` is **true**.
     * The minimum value is 1.
     */
    max_per_stream?: number;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per live
     * stream (see the `max_per_user_per_stream` field).
     *
     * @remarks The `max_per_user_per_stream` field is required if this is **true**.
     */
    is_max_per_user_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per user per live stream.
     *
     * @remarks Applied only if `is_max_per_user_per_stream_enabled` is **true**.
     * The minimum value is 1.
     */
    max_per_user_per_stream?: number;
    /**
     * A Boolean value that determines whether to apply a cooldown period between redemptions (see the
     * `global_cooldown_seconds` field for the duration of the cooldown period).
     *
     * @remarks The `global_cooldown_seconds` field is required if this is **true**.
     */
    is_global_cooldown_enabled?: boolean;
    /**
     * The cooldown period, in seconds.
     *
     * @remarks Applied only if the `is_global_cooldown_enabled` field is **true**.
     * The minimum value is 1 and the maximum value is 604,800 (7 days).
     * The Creator Dashboard shows cooldowns in whole minutes, so a cooldown under 60 seconds appears there as
     * 0 minutes.
     */
    global_cooldown_seconds?: number;
}

/**
 * A list that contains the updated Custom Power-up.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#update-custom-power-up
 */
export interface RESTPatchCustomPowerUpResponseBody extends RESTResponseBody<APICustomPowerUp> {}

/**
 * The query parameters for the *Delete Custom Power-up* endpoint.
 *
 * @remarks Deletes a Custom Power-up that the broadcaster created.
 * The app used to create the Custom Power-up is the only app that may delete it.
 * If the Custom Power-up is currently available on the channel, it's removed.
 * Currently in **open beta**.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#delete-custom-power-up
 */
export interface RESTDeleteCustomPowerUpQueryParams {
    /**
     * The ID of the broadcaster that created the Custom Power-up.
     *
     * @remarks If you use a user access token, this ID must match the user ID in the token.
     */
    broadcaster_id: string;
    /**
     * The ID of the Custom Power-up to delete.
     */
    id: string;
}
