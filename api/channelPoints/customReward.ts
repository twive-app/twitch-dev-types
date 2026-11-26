import type {
    APIGlobalCooldownSetting,
    APIImageSet,
    APIMaxPerStreamSetting,
    APIMaxPerUserPerStreamSetting,
    RESTResponseBody,
} from "../common";

/**
 * Custom reward you created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward
 */
export interface APICustomReward {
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
     * The ID that uniquely identifies this custom reward.
     */
    id: string;
    /**
     * The title of the reward.
     */
    title: string;
    /**
     * The prompt shown to the viewer when they redeem the reward if user input is required
     * (see the `is_user_input_required` field).
     */
    prompt: string;
    /**
     * The cost of the reward in Channel Points.
     */
    cost: number;
    /**
     * A set of custom images for the reward.
     *
     * @remarks This field is set to **null** if the broadcaster didn’t upload images.
     */
    image: APIImageSet|null;
    /**
     * A set of default images for the reward.
     */
    default_image: APIImageSet;
    /**
     * The background color to use for the reward. The color is in Hex format (for example, #00E5CB).
     */
    background_color: string;
    /**
     * A Boolean value that determines whether the reward is enabled.
     *
     * @remarks Is **true** if enabled; otherwise, **false**. Disabled rewards aren’t shown to the user.
     */
    is_enabled: boolean;
    /**
     * A Boolean value that determines whether the user must enter information when redeeming the reward.
     *
     * @remarks Is **true** if the reward requires user input.
     */
    is_user_input_required: boolean;
    /**
     * The settings used to determine whether to apply a maximum to the number to the redemptions allowed per live
     * stream.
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
     * A Boolean value that determines whether the reward is currently paused.
     *
     * @remarks Is **true** if the reward is paused. Viewers can’t redeem paused rewards.
     */
    is_paused: boolean;
    /**
     * A Boolean value that determines whether the reward is currently in stock.
     *
     * @remarks Is **true** if the reward is in stock. Viewers can’t redeem out of stock rewards.
     */
    is_in_stock: boolean;
    /**
     * A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward
     * is redeemed.
     *
     * @remarks If **false**, status is UNFULFILLED and follows the normal request queue process.
     */
    should_redemptions_skip_request_queue: boolean;
    /**
     * The number of redemptions redeemed during the current live stream.
     *
     * @remarks The number counts against the `max_per_stream_setting` limit.
     * This field is **null** if the broadcaster’s stream isn’t live or *max_per_stream_setting* isn’t enabled.
     */
    redemptions_redeemed_current_stream: number|null;
    /**
     * The timestamp of when the cooldown period expires.
     *
     * @remarks Is null if the reward isn’t in a cooldown state (see the `global_cooldown_setting` field).
     */
    cooldown_expires_at: string|null;
}

/**
 * The query parameters for the *Create Custom Rewards* endpoint.
 *
 * @remarks Creates a Custom Reward in the broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#create-custom-rewards
 */
export interface RESTPostCustomRewardsQueryParams {
    /**
     * The ID of the broadcaster to add the custom reward to.
     *
     * @remarks This ID must match the user ID found in the OAuth token.
     */
    broadcaster_id: string;
}

/**
 * The request body for the *Create Custom Rewards* endpoint.
 *
 * @remarks Creates a Custom Reward in the broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#create-custom-rewards
 */
export interface RESTPostCustomRewardsRequestBody {
    /**
     * The custom reward's title.
     *
     * @remarks The title may contain a maximum of 45 characters, and it must be unique (case-insensitive) amongst all
     * the broadcaster's custom rewards.
     */
    title: string;
    /**
     * The cost of the reward, in Channel Points.
     *
     * @remarks The minimum is 1 point and the maximum is 1,000,000,000 points.
     */
    cost: number;
    /**
     * The prompt shown to the viewer when they redeem the reward.
     *
     * @remarks Specify a prompt if *is_user_input_required* is **true**.
     */
    prompt?: string;
    /**
     * A Boolean value that determines whether the reward is enabled.
     *
     * @remarks Viewers see only enabled rewards.
     * The default is **true**.
     */
    is_enabled?: boolean;
    /**
     * The background color to use for the reward.
     *
     * @remarks Specify the color using Hex format (for example, #9147FF).
     * If you omit it or set it to an empty string, the reward gets a randomly chosen color.
     */
    background_color?: string;
    /**
     * A Boolean value that determines whether the user needs to enter information when redeeming the reward.
     *
     * @remarks See the *prompt* field.
     * The default is **false**.
     */
    is_user_input_required?: boolean;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see
     * the *max_per_stream* field).
     *
     * @remarks The default is **false**.
     */
    is_max_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per live stream.
     *
     * @remarks Applied only if *is_max_per_stream_enabled* is **true**.
     * The minimum value is 1.
     */
    max_per_stream?: number;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream
     * (see the *max_per_user_per_stream* field).
     *
     * @remarks The default is **false**.
     */
    is_max_per_user_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per user per stream.
     *
     * @remarks Applied only if *is_max_per_user_per_stream_enabled* is **true**.
     * The minimum value is 1.
     */
    max_per_user_per_stream?: number;
    /**
     * A Boolean value that determines whether to apply a cooldown period between redemptions (see the
     * *global_cooldown_seconds* field for the duration of the cooldown period).
     *
     * @remarks The default is **false**.
     */
    is_global_cooldown_enabled?: boolean;
    /**
     * The cooldown period, in seconds.
     *
     * @remarks Applied only if the *is_global_cooldown_enabled* field is **true**.
     * The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.
     */
    global_cooldown_seconds?: number;
    /**
     * A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward
     * is redeemed.
     *
     * @remarks If **false**, status is set to UNFULFILLED and follows the normal request queue process.
     * The default is **false**.
     */
    should_redemptions_skip_request_queue?: boolean;
}

/**
 * A list that contains the single custom reward you created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#create-custom-rewards
 */
export interface RESTPostCustomRewardsResponseBody extends RESTResponseBody<APICustomReward> {}

/**
 * The query parameters for the *Delete Custom Reward* endpoint.
 *
 * @remarks Deletes a custom reward that the broadcaster created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#delete-custom-reward
 */
export interface RESTDeleteCustomRewardQueryParams {
    /**
     * The ID of the broadcaster that created the custom reward.
     *
     * @remarks This ID must match the user ID found in the OAuth token.
     */
    broadcaster_id: string;
    /**
     * The ID of the custom reward to delete.
     */
    id: string;
}

/**
 * The query parameters for the *Get Custom Reward* endpoint.
 *
 * @remarks Gets a list of custom rewards that the specified broadcaster created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward
 */
export interface RESTGetCustomRewardQueryParams {
    /**
     * The ID of the broadcaster whose custom rewards you want to get.
     *
     * @remarks This ID must match the user ID found in the OAuth token.
     */
    broadcaster_id: string;
    /**
     * A list of IDs to filter the rewards by.
     *
     * @remarks To specify more than one ID, include this parameter for each reward you want to get.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 50 IDs.
     * Duplicate IDs are ignored.
     * The response contains only the IDs that were found.
     * If none of the IDs were found, the response is 404 Not Found.
     */
    id?: string;
    /**
     * A Boolean value that determines whether the response contains only the custom rewards that the app may manage
     * (the app is identified by the ID in the Client-Id header).
     *
     * @remarks Set to **true** to get only the custom rewards that the app may manage.
     * The default is **false**.
     */
    only_manageable_rewards?: boolean;
}

/**
 * A list of custom rewards.
 *
 * @remarks The list is in ascending order by `id`.
 * If the broadcaster hasn't created custom rewards, the list is empty.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward
 */
export interface RESTGetCustomRewardsResponseBody extends RESTResponseBody<APICustomReward> {}

/**
 * The query parameters for the *Update Custom Reward* endpoint.
 *
 * @remarks Updates a custom reward.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-custom-reward
 */
export interface RESTPatchCustomRewardQueryParams {
    /**
     * The ID of the broadcaster that's updating the reward.
     *
     * @remarks This ID must match the user ID found in the OAuth token.
     */
    broadcaster_id: string;
    /**
     * The ID of the reward to update.
     */
    id: string;
}

/**
 * The request body for the *Update Custom Reward* endpoint.
 *
 * @remarks Updates a custom reward.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-custom-reward
 */
export interface RESTPatchCustomRewardRequestBody {
    /**
     * The reward's title.
     *
     * @remarks The title may contain a maximum of 45 characters, and it must be unique (case-insensitive) amongst all
     * the broadcaster's custom rewards.
     */
    title?: string;
    /**
     * The prompt shown to the viewer when they redeem the reward.
     *
     * @remarks Specify a prompt if *is_user_input_required* is **true**.
     * If the prompt is empty or contains only whitespace, the reward's current prompt isn't changed.
     */
    prompt?: string;
    /**
     * The cost of the reward, in channel points.
     *
     * @remarks The minimum is 1 point and the maximum is 1,000,000,000 points.
     */
    cost?: number;
    /**
     * The background color to use for the reward.
     *
     * @remarks Specify the color using Hex format (for example, #00E5CB).
     */
    background_color?: string;
    /**
     * A Boolean value that indicates whether the reward is enabled.
     *
     * @remarks Set to **true** to enable the reward.
     * Viewers see only enabled rewards.
     */
    is_enabled?: boolean;
    /**
     * A Boolean value that determines whether users must enter information to redeem the reward.
     *
     * @remarks Set to **true** if user input is required.
     * See the *prompt* field.
     */
    is_user_input_required?: boolean;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see
     * the *max_per_stream* field).
     *
     * @remarks Set to **true** to limit redemptions.
     */
    is_max_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per live stream.
     *
     * @remarks Applied only if *is_max_per_stream_enabled* is **true**.
     * The minimum value is 1.
     */
    max_per_stream?: number;
    /**
     * A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream
     * (see *max_per_user_per_stream*).
     *
     * @remarks Set to **true** to limit redemptions.
     */
    is_max_per_user_per_stream_enabled?: boolean;
    /**
     * The maximum number of redemptions allowed per user per stream.
     *
     * @remarks Applied only if *is_max_per_user_per_stream_enabled* is **true**.
     * The minimum value is 1.
     */
    max_per_user_per_stream?: number;
    /**
     * A Boolean value that determines whether to apply a cooldown period between redemptions.
     *
     * @remarks Set to **true** to apply a cooldown period.
     * For the duration of the cooldown period, see *global_cooldown_seconds*.
     */
    is_global_cooldown_enabled?: boolean;
    /**
     * The cooldown period, in seconds.
     *
     * @remarks Applied only if *is_global_cooldown_enabled* is **true**.
     * The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.
     */
    global_cooldown_seconds?: number;
    /**
     * A Boolean value that determines whether to pause the reward.
     *
     * @remarks Set to **true** to pause the reward.
     * Viewers can't redeem paused rewards.
     */
    is_paused?: boolean;
    /**
     * A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward
     * is redeemed.
     *
     * @remarks If **false**, status is set to UNFULFILLED and follows the normal request queue process.
     */
    should_redemptions_skip_request_queue?: boolean;
}

/**
 * The list contains the single reward that you updated.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-custom-reward
 */
export interface RESTPatchCustomRewardResponseBody extends RESTResponseBody<APICustomReward> {}
