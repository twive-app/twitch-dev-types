import type {RESTResponseBody} from "../common";

/**
 * The location of where the extension's configuration is stored.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export enum APIExtensionConfigurationLocation {
    /**
     * The Extensions Configuration Service hosts the configuration.
     */
    Hosted = "hosted",
    /**
     * The Extension Backend Service (EBS) hosts the configuration.
     */
    Custom = "custom",
    /**
     * The extension doesn't require configuration.
     */
    None = "none",
}

/**
 * The extension's state.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export enum APIExtensionState {
    /**
     * The extension was approved.
     */
    Approved = "Approved",
    /**
     * Hosted Test.
     *
     * @remarks The version's files are uploaded and served from the Twitch CDN for testing.
     */
    AssetsUploaded = "AssetsUploaded",
    /**
     * The extension was deleted.
     */
    Deleted = "Deleted",
    /**
     * A previously released version that a newer release replaced.
     */
    Deprecated = "Deprecated",
    /**
     * The extension is in review.
     */
    InReview = "InReview",
    /**
     * Local Test.
     *
     * @remarks The version's files are served from its Testing Base URI.
     */
    InTest = "InTest",
    /**
     * The extension is waiting for an action of the developer.
     */
    PendingAction = "PendingAction",
    /**
     * The extension was rejected.
     */
    Rejected = "Rejected",
    /**
     * The extension is released.
     */
    Released = "Released",
}

/**
 * Indicates whether the extension can view the user's subscription level on the channel that the extension is installed
 * on.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export enum APIExtensionSubscriptionsSupportLevel {
    /**
     * The extension can't view the user’s subscription level.
     */
    None = "none",
    /**
     * The extension can view the user’s subscription level.
     */
    Optional = "optional",
}

/**
 * Describes how the extension is displayed on mobile devices.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface APIExtensionMobileView {
    /**
     * The HTML file that is shown to viewers on mobile devices.
     * 
     * @remarks This page is presented to viewers as a panel behind the chat area of the mobile app.
     */
    viewer_url: string;
}

/**
 * Describes how the extension is rendered if the extension may be activated as a panel extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface APIExtensionPanelView {
    /**
     * The HTML file that is shown to viewers on the channel page when the extension is activated in a Panel slot.
     */
    viewer_url: string;
    /**
     * The height, in pixels, of the panel component that the extension is rendered in.
     */
    height: number;
    /**
     * A Boolean value that determines whether the extension can link to non-Twitch domains.
     *
     * @remarks Is **true** if `allowlisted_panel_urls` isn't empty.
     */
    can_link_external_content: boolean;
}

/**
 * Describes how the extension is rendered if the extension may be activated as a video-component extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface APIExtensionComponentView {
    /**
     * The HTML file that is shown to viewers on the channel page when the extension is activated in a Video -
     * Component slot.
     */
    viewer_url: string;
    /**
     * The width value of the ratio (width : height) which determines the extension’s width,
     * and how the extension’s iframe will resize in different video player environments.
     */
    aspect_ratio_x: number;
    /**
     * The height value of the ratio (width : height) which determines the extension’s height,
     * and how the extension’s iframe will resize in different video player environments.
     */
    aspect_ratio_y: number;
    /**
     * A Boolean value that determines whether to apply CSS zoom.
     *
     * @remarks If **true**, a CSS zoom is applied such that the size of the extension is variable but the inner
     * dimensions are fixed based on Scale Pixels. This allows your extension to render as if it is of fixed width
     * and height. If **false**, the inner dimensions of the extension iframe are variable, meaning your extension must
     * implement responsiveness.
     */
    autoscale: boolean;
    /**
     * The base width, in pixels, of the extension to use when scaling (see `autoscale`).
     *
     * @remarks This value is ignored if `autoscale` is **false**.
     */
    scale_pixels?: number;
    /**
     * The height as a percent of the maximum height of a video component extension, multiplied by 100.
     *
     * @remarks Values are between 100 and 10000; for example, 5333 means 53.33%.
     */
    target_height: number;
    /**
     * A Boolean value that determines whether the extension can link to non-Twitch domains.
     *
     * @remarks Twitch sets this value; you can't change it.
     */
    can_link_external_content: boolean;
    /**
     * @deprecated
     */
    aspect_width?: number;
    /**
     * @deprecated
     */
    aspect_height?: number;
    /**
     * @deprecated
     */
    size?: number;
    /**
     * @deprecated
     */
    zoom?: boolean;
    /**
     * @deprecated
     */
    zoom_pixels?: number;
}

/**
 * Describes how the extension is rendered if the extension may be activated as a video-overlay extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface APIExtensionView {
    /**
     * The HTML file shown to broadcasters while they are configuring your extension within the Extension Manager.
     */
    viewer_url: string;
    /**
     * A Boolean value that determines whether the extension can link to non-Twitch domains.
     *
     * @remarks For `config` and `live_config`, it is **true** if `allowlisted_config_urls` isn't empty.
     * For `video_overlay`, Twitch sets this value; you can't change it.
     */
    can_link_external_content: boolean;
}

/**
 * Describes all views-related information such as how the extension is displayed on mobile devices.
 *
 * @remarks The object includes only the views that the extension supports.
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface APIExtensionViews {
    /**
     * Describes how the extension is displayed on mobile devices.
     */
    mobile?: APIExtensionMobileView;
    /**
     * Describes how the extension is rendered if the extension may be activated as a panel extension.
     */
    panel?: APIExtensionPanelView;
    /**
     * Describes how the extension is rendered if the extension may be activated as a video-overlay extension.
     */
    video_overlay?: APIExtensionView;
    /**
     * Describes how the extension is rendered if the extension may be activated as a video-component extension.
     */
    component?: APIExtensionComponentView;
    /**
     * Describes the view that is shown to broadcasters while they are configuring your extension within the Extension
     * Manager.
     */
    config?: APIExtensionView;
    /**
     * Describes the view that is shown to broadcasters in a pop-out window when they open the extension's Quick Action
     * in the Creator Dashboard.
     *
     * @remarks The `viewer_url` is used for actions that broadcasters take while the extension is active,
     * such as creating a new poll.
     */
    live_config?: APIExtensionView;
}

/**
 * Specified extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface APIExtension {
    /**
     * The name of the user or organization that owns the extension.
     */
    author_name: string;
    /**
     * A Boolean value that determines whether the extension has features that use Bits.
     * 
     * @remarks Is **true** if the extension has features that use Bits.
     */
    bits_enabled: boolean;
    /**
     * A Boolean value that determines whether the user in the JWT's `user_id` field can install this version of the
     * extension on their channel.
     *
     * @remarks Is **false** if the version is Deprecated, Rejected, or Deleted, or if the version has a Streamer
     * Allowlist (configured on Twitch's {@link https://dev.twitch.tv/console/extensions developer site} under
     * Extensions -> Extension -> Version -> Access) that doesn't include the user.
     */
    can_install: boolean;
    /**
     * The location of where the extension’s configuration is stored.
     */
    configuration_location: APIExtensionConfigurationLocation;
    /**
     * A longer description of the extension. It appears on the details page.
     */
    description: string;
    /**
     * A URL to the extension’s Terms of Service.
     */
    eula_tos_url: string;
    /**
     * A Boolean value that determines whether the extension can communicate with the installed channel’s chat.
     * 
     * @remarks Is **true** if the extension can communicate with the channel’s chat room.
     */
    has_chat_support: boolean;
    /**
     * A URL to the extension's Logo Image (100x100), which is displayed in the Extensions directory.
     */
    icon_url: string;
    /**
     * A dictionary that contains URLs to the extension's images.
     *
     * @remarks The key identifies the image's size, and the value contains the image's URL.
     * The possible keys are `24x24` (Taskbar Icon Image), `100x100` (Logo Image), and `300x200` (Discovery Image).
     * A key is included only if that image was uploaded.
     */
    icon_urls: Map<string, string>;
    /**
     * The extension’s ID.
     */
    id: string;
    /**
     * The extension’s name.
     */
    name: string;
    /**
     * A URL to the extension’s privacy policy.
     */
    privacy_policy_url: string;
    /**
     * A Boolean value that determines whether the extension wants to explicitly
     * ask viewers to link their Twitch identity.
     */
    request_identity_link: boolean;
    /**
     * A list of URLs to screenshots that are shown in the Extensions marketplace.
     */
    screenshot_urls: string[];
    /**
     * The extension’s state.
     */
    state: APIExtensionState;
    /**
     * Indicates whether the extension can view the user’s subscription level
     * on the channel that the extension is installed on.
     */
    subscriptions_support_level: APIExtensionSubscriptionsSupportLevel;
    /**
     * A short description of the extension that streamers see
     * when hovering over the discovery splash screen in the Extensions manager.
     */
    summary: string;
    /**
     * The email address that users use to get support for the extension.
     */
    support_email: string;
    /**
     * The extension’s version number.
     */
    version: string;
    /**
     * A brief description displayed on the channel to explain how the extension works.
     */
    viewer_summary: string;
    /**
     * Describes all views-related information such as how the extension is displayed on mobile devices.
     */
    views: APIExtensionViews;
    /**
     * The URLs that the extension's config and live config views may link to.
     *
     * @remarks If this list isn't empty, `can_link_external_content` is **true** for those views.
     * The allowlist is configured on Twitch's {@link https://dev.twitch.tv/console/extensions developer site}
     * under Extensions -> Extension -> Version -> Capabilities.
     */
    allowlisted_config_urls: string[];
    /**
     * The URLs that the extension's panel view may link to.
     *
     * @remarks If this list isn't empty, `can_link_external_content` is **true** for the panel view.
     * The allowlist is configured on Twitch's {@link https://dev.twitch.tv/console/extensions developer site}
     * under Extensions -> Extension -> Version -> Capabilities.
     */
    allowlisted_panel_urls: string[];
}

/**
 * The query parameters for the *Get Extensions* endpoint.
 *
 * @remarks Gets information about an extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface RESTGetExtensionsQueryParams {
    /**
     * The ID of the extension to get.
     *
     * @remarks Must match the client ID in the Client-Id header.
     */
    extension_id: string;
    /**
     * The version of the extension to get.
     *
     * @remarks If not specified, it returns the released version.
     * If the extension doesn't have a released version, you must specify a version; otherwise, the request fails with
     * 404 Not Found.
     */
    extension_version?: string;
}

/**
 * A list that contains the specified extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
 */
export interface RESTGetExtensionsResponseBody extends RESTResponseBody<APIExtension> {}

/**
 * The query parameters for the *Get Released Extensions* endpoint.
 *
 * @remarks Returns the extension if its `state` is Released.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-released-extensions
 */
export interface RESTGetReleasedExtensionsQueryParams {
    /**
     * The ID of the extension to get.
     */
    extension_id: string;
    /**
     * The version of the extension to get.
     *
     * @remarks If not specified, it returns the released version.
     * If specified, it must be the currently released version; any other version, including one that was released
     * before, returns 401 Unauthorized.
     */
    extension_version?: string;
}

/**
 * A list that contains the specified extension.
 *
 * @remarks For this endpoint, `can_install` determines whether broadcasters can install the extension without being
 * on an allowlist.
 * It is **false** if the version has a Streamer Allowlist (configured on Twitch's
 * {@link https://dev.twitch.tv/console/extensions developer site} under Extensions -> Extension -> Version -> Access).
 * This endpoint doesn't check whether a specific broadcaster is on the allowlist.
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-released-extensions
 */
export interface RESTGetReleasedExtensionsResponseBody extends RESTResponseBody<APIExtension> {}
