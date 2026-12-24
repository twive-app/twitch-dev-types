import type {RESTResponseBody} from "../common";

/**
 * The type of segment.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-configuration-segment
 */
export enum APIExtensionConfigurationSegmentType {
    /**
     * The configuration segment that the broadcaster sets for their channel.
     */
    Broadcaster = "broadcaster",
    /**
     * The configuration segment that the developer sets for a specific channel.
     */
    Developer = "developer",
    /**
     * The configuration segment that the developer sets for all channels.
     */
    Global = "global",
}

/**
 * An item in the list of requested configuration segments.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-configuration-segment
 */
export interface APIExtensionConfigurationSegment {
    /**
     * The type of segment.
     */
    segment: APIExtensionConfigurationSegmentType;
    /**
     * The ID of the broadcaster that installed the extension.
     * 
     * @remarks Is an empty string if `segment` is global.
     */
    broadcaster_id: string;
    /**
     * The contents of the segment.
     * 
     * @remarks This string may be a plain-text string or a string-encoded JSON object.
     */
    content: string;
    /**
     * The version number that identifies this definition of the segment’s data.
     */
    version: string;
}

/**
 * The query parameters for the *Get Extension Configuration Segment* endpoint.
 *
 * @remarks Gets one or more configuration segments that your extension stored in the Extension Configuration Service.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-configuration-segment
 */
export interface RESTGetExtensionConfigurationSegmentQueryParams {
    /**
     * The ID of the broadcaster that installed the extension.
     *
     * @remarks This parameter is required if you set the *segment* parameter to broadcaster or developer.
     * It's ignored for the global segment, so you can get the global segment and the broadcaster or developer segment
     * in the same request.
     */
    broadcaster_id?: string;
    /**
     * The ID of the extension that contains the configuration segment you want to get.
     *
     * @remarks Must match the client ID in the Client-Id header.
     */
    extension_id: string;
    /**
     * The type of configuration segment to get.
     *
     * @remarks To get more than one segment, include this parameter for each segment, for example,
     * `segment=broadcaster&segment=developer`.
     * If you don't specify a segment, the list in the response is empty.
     * Values are case-sensitive.
     * If you specify the same segment more than once, the response includes it more than once.
     */
    segment?: APIExtensionConfigurationSegmentType
}

/**
 * The list of requested configuration segments.
 *
 * @remarks The list is returned in the same order that you specified the list of segments in the request.
 * Segments that haven't been set aren't included in the list.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-configuration-segment
 */
export interface RESTGetExtensionConfigurationSegmentResponseBody extends RESTResponseBody<APIExtensionConfigurationSegment> {}

/**
 * The request body for the *Set Extension Configuration Segment* endpoint.
 *
 * @remarks Updates an Extension configuration segment.
 * The segment is limited to 5 KB.
 * Extensions that are active on a channel do not receive the updated configuration.
 * Each request replaces the whole segment, including its version.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#set-extension-configuration-segment
 */
export interface RESTPutExtensionConfigurationSegmentRequestBody {
    /**
     * The ID of the extension to update.
     */
    extension_id: string;
    /**
     * The configuration segment to update.
     */
    segment: APIExtensionConfigurationSegmentType;
    /**
     * The ID of the broadcaster that installed the extension.
     *
     * @remarks Include this field only if the *segment* is set to developer or broadcaster.
     */
    broadcaster_id?: string;
    /**
     * The contents of the segment.
     *
     * @remarks This string may be a plain-text string or a string-encoded JSON object.
     * If not specified, the segment's content is set to an empty string.
     */
    content?: string;
    /**
     * The version number that identifies this definition of the segment's data.
     *
     * @remarks If not specified, the segment is saved with an empty version string.
     */
    version?: string;
}

/**
 * The query parameters for the *Set Extension Required Configuration* endpoint.
 *
 * @remarks Updates the extension's required_configuration string.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#set-extension-required-configuration
 */
export interface RESTPutExtensionRequiredConfigurationQueryParams {
    /**
     * The ID of the broadcaster whose channel the extension will be activated on.
     *
     * @remarks The request succeeds even if the broadcaster hasn't installed the extension yet.
     */
    broadcaster_id: string;
}

/**
 * The request body for the *Set Extension Required Configuration* endpoint.
 *
 * @remarks Updates the extension's required_configuration string.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#set-extension-required-configuration
 */
export interface RESTPutExtensionRequiredConfigurationRequestBody {
    /**
     * The ID of the extension to update.
     */
    extension_id: string;
    /**
     * The version of the extension to update.
     */
    extension_version: string;
    /**
     * The required_configuration string to use with the extension.
     *
     * @remarks Must exactly match the **Required Per Channel Configuration** string set for the version in
     * `extension_version`.
     */
    required_configuration: string;
}
