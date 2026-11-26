import type {RESTResponseBody} from "../common";

/**
 * Information about the guest's audio settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-session
 */
export interface APIGuestStarMediaSettings {
    /**
     * Flag determining whether the host is allowing this media type.
     */
    is_host_enabled: boolean;
    /**
     * Flag determining whether the guest has enabled this media type.
     */
    is_guest_enabled: boolean;
    /**
     * Flag determining whether this media type is available for use by the guest.
     */
    is_available: boolean;
}

/**
 * A guest currently interacting with the Guest Star session.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-session
 */
export interface APIGuestStar {
    /**
     * ID representing this guest's slot assignment.
     *
     * @remarks Host is in slot "0", except when the user in *moderator_id* holds a guest slot in the session.
     * Slots are then numbered from that guest's point of view, with the guest in slot "0".
     * Guests are assigned the following consecutive IDs (e.g, "1", "2", "3", etc.).
     * Screen Share is represented as a special guest with the ID "SCREENSHARE".
     * The identifier here matches the ID referenced in browser source links used in broadcasting software.
     */
    slot_id: string;
    /**
     * Flag determining whether the guest is visible in the browser source in the host's streaming software.
     */
    is_live: boolean;
    /**
     * User ID of the guest assigned to this slot.
     */
    user_id: string;
    /**
     * Value from 0 to 200 representing the host's volume setting for this guest.
     *
     * @remarks The default is **100**.
     */
    volume: number;
    /**
     * Timestamp when this guest was assigned a slot in the session.
     */
    assigned_at: string;
    /**
     * Information about the guest's audio settings.
     */
    audio: APIGuestStarMediaSettings;
    /**
     * Information about the guest's video settings.
     */
    video: APIGuestStarMediaSettings;
}

/**
 * Summary of the session details.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-session
 */
export interface APIGuestStarSession {
    /**
     * ID uniquely representing the Guest Star session.
     */
    id: string;
    /**
     * List of guests currently interacting with the Guest Star session.
     */
    guests: APIGuestStar[];
}

/**
 * The query parameters for the *Get Guest Star Session* endpoint.
 *
 * @remarks Gets information about an ongoing Guest Star session for a particular channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-session
 */
export interface RESTGetGuestStarSessionQueryParams {
    /**
     * ID for the user hosting the Guest Star session.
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
 * Summary of the session details.
 *
 * @remarks The list is empty if the broadcaster has no active session, or if the user in *moderator_id* isn't the
 * broadcaster, a guest or invited user in the session, or one of the broadcaster's {@link
 * https://help.twitch.tv/s/article/stream-together#settings Guest Star moderators}.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-session
 */
export interface RESTGetGuestStarSessionResponseBody extends RESTResponseBody<APIGuestStarSession> {}

/**
 * The query parameters for the *Create Guest Star Session* endpoint.
 *
 * @remarks Programmatically creates a Guest Star session on behalf of the broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#create-guest-star-session
 */
export interface RESTPostGuestStarSessionQueryParams {
    /**
     * The ID of the broadcaster you want to create a Guest Star session for.
     *
     * @remarks Provided *broadcaster_id* must match the `user_id` in the authentication token.
     */
    broadcaster_id: string;
}

/**
 * Summary of the session details.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#create-guest-star-session
 */
export interface RESTPostGuestStarSessionResponseBody extends RESTResponseBody<APIGuestStarSession> {}

/**
 * The query parameters for the *End Guest Star Session* endpoint.
 *
 * @remarks Programmatically ends a Guest Star session on behalf of the broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#end-guest-star-session
 */
export interface RESTDeleteGuestStarSessionQueryParams {
    /**
     * The ID of the broadcaster you want to end a Guest Star session for.
     *
     * @remarks Provided *broadcaster_id* must match the `user_id` in the authentication token.
     */
    broadcaster_id: string;
    /**
     * ID for the session to end on behalf of the broadcaster.
     */
    session_id: string;
}

/**
 * Summary of the session details when the session was ended.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#end-guest-star-session
 */
export interface RESTDeleteGuestStarSessionResponseBody extends RESTResponseBody<APIGuestStarSession> {}
