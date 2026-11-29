import type {RESTResponseBody} from "../common";

/**
 * Object with the broadcaster's updated Shield Mode status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-shield-mode-status
 */
export interface APIShieldModeStatus {
    /**
     * A Boolean value that determines whether Shield Mode is active.
     *
     * @remarks Is **true** if the broadcaster activated Shield Mode; otherwise, **false**.
     */
    is_active: boolean;
    /**
     * An ID that identifies the moderator that last activated Shield Mode.
     *
     * @remarks Is an empty string if Shield Mode hasn’t been previously activated.
     */
    moderator_id: string;
    /**
     * The moderator’s login name.
     *
     * @remarks Is an empty string if Shield Mode hasn’t been previously activated.
     */
    moderator_login: string;
    /**
     * The moderator’s display name.
     *
     * @remarks Is an empty string if Shield Mode hasn’t been previously activated.
     */
    moderator_name: string;
    /**
     * The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated.
     *
     * @remarks Is an empty string if Shield Mode hasn’t been previously activated.
     */
    last_activated_at: string;
}

/**
 * The query parameters for the *Update Shield Mode Status* endpoint.
 *
 * @remarks Activates or deactivates the broadcaster's Shield Mode.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#update-shield-mode-status
 */
export interface RESTPutShieldModeStatusQueryParams {
    /**
     * The ID of the broadcaster whose Shield Mode you want to activate or deactivate.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that is one of the broadcaster's moderators.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    moderator_id: string;
}

/**
 * The request body for the *Update Shield Mode Status* endpoint.
 *
 * @remarks Activates or deactivates the broadcaster's Shield Mode.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#update-shield-mode-status
 */
export interface RESTPutShieldModeStatusRequestBody {
    /**
     * A Boolean value that determines whether to activate Shield Mode.
     *
     * @remarks Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.
     *
     * @remarks Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.
     */
    is_active: boolean;
}

/**
 * A list that contains a single object with the broadcaster's updated Shield Mode status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#update-shield-mode-status
 */
export interface RESTPutShieldModeStatusResponseBody extends RESTResponseBody<APIShieldModeStatus> {}

/**
 * The query parameters for the *Get Shield Mode Status* endpoint.
 *
 * @remarks Gets the broadcaster's Shield Mode activation status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-shield-mode-status
 */
export interface RESTGetShieldModeStatusQueryParams {
    /**
     * The ID of the broadcaster whose Shield Mode activation status you want to get.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that is one of the broadcaster's moderators.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    moderator_id: string;
}

/**
 * A list that contains a single object with the broadcaster's Shield Mode status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-shield-mode-status
 */
export interface RESTGetShieldModeStatusResponseBody extends RESTResponseBody<APIShieldModeStatus> {}
