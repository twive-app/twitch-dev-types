import type {RESTResponseBody} from "../common";

/**
 * Status representing the invited user's join state.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-invites
 */
export enum APIGuestStarInviteStatus {
    /**
     * The user has been invited to the session but has not acknowledged it.
     */
    Invited = "INVITED",
    /**
     * The invited user has acknowledged the invite and joined the waiting room,
     * but may still be setting up their media devices or otherwise preparing to join the call.
     */
    Accepted = "ACCEPTED",
    /**
     * The invited user has signaled they are ready to join the call from the waiting room.
     */
    Ready = "READY",
}

/**
 * An item in the list of invite objects describing the invited users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-invites
 */
export interface APIGuestStarInvite {
    /**
     * Twitch User ID corresponding to the invited guest
     */
    user_id: string;
    /**
     * Timestamp when this user was invited to the session.
     */
    invited_at: string;
    /**
     * Status representing the invited user’s join state.
     */
    status: APIGuestStarInviteStatus;
    /**
     * Flag signaling that the invited user has chosen to disable their local video device.
     *
     * @remarks The user has hidden themselves, but they may choose to reveal their video feed upon joining the session.
     */
    is_video_enabled: boolean;
    /**
     * Flag signaling that the invited user has chosen to disable their local audio device.
     *
     * @remarks The user has muted themselves, but they may choose to unmute their audio feed upon joining the session.
     */
    is_audio_enabled: boolean;
    /**
     * Flag signaling that the invited user has a video device available for sharing.
     */
    is_video_available: boolean;
    /**
     * Flag signaling that the invited user has an audio device available for sharing.
     */
    is_audio_available: boolean;
}

/**
 * The query parameters for the *Get Guest Star Invites* endpoint.
 *
 * @remarks Provides the caller with a list of pending invites to a Guest Star session, including the invitee's ready
 * status while joining the waiting room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-invites
 */
export interface RESTGetGuestStarInvitesQueryParams {
    /**
     * The ID of the broadcaster running the Guest Star session.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the `user_id` in the user access token.
     */
    moderator_id: string;
    /**
     * The session ID to query for invite status.
     */
    session_id: string;
}

/**
 * A list of invite objects describing the invited users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-invites
 */
export interface RESTGetGuestStarInvitesResponseBody extends RESTResponseBody<APIGuestStarInvite> {}

/**
 * The query parameters for the *Send Guest Star Invite* endpoint.
 *
 * @remarks Sends an invitation to a specified guest on behalf of the broadcaster for a Guest Star session in progress.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#send-guest-star-invite
 */
export interface RESTPostGuestStarInviteQueryParams {
    /**
     * The ID of the broadcaster running the Guest Star session.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the `user_id` in the user access token.
     */
    moderator_id: string;
    /**
     * The session ID for the invite to be sent on behalf of the broadcaster.
     */
    session_id: string;
    /**
     * Twitch User ID for the guest to invite to the Guest Star session.
     */
    guest_id: string;
}

/**
 * The query parameters for the *Delete Guest Star Invite* endpoint.
 *
 * @remarks Revokes a previously sent invite for a Guest Star session.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#delete-guest-star-invite
 */
export interface RESTDeleteGuestStarInviteQueryParams {
    /**
     * The ID of the broadcaster running the Guest Star session.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the `user_id` in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the session for the invite to be revoked on behalf of the broadcaster.
     */
    session_id: string;
    /**
     * Twitch User ID for the guest to revoke the Guest Star session invite from.
     */
    guest_id: string;
}
