/**
 * The query parameters for the *Assign Guest Star Slot* endpoint.
 *
 * @remarks Allows a previously invited user to be assigned a slot within the active Guest Star session, once that guest
 * has indicated they are ready to join.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#assign-guest-star-slot
 */
export interface RESTPostGuestStarSlotQueryParams {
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
     * The ID of the Guest Star session in which to assign the slot.
     */
    session_id: string;
    /**
     * The Twitch User ID corresponding to the guest to assign a slot in the session.
     *
     * @remarks This user must already have an invitation to this session, and have indicated that they are ready to join.
     */
    guest_id: string;
    /**
     * The slot assignment to give to the user.
     *
     * @remarks Must be a numeric identifier between "1" and "N" where N is the max number of slots for the session.
     * Max number of slots allowed for the session is reported by {@link
     * https://dev.twitch.tv/docs/api/reference/guest-star#get-channel-guest-star-settings Get Channel Guest Star
     * Settings}.
     * If another guest already holds the slot, that guest is removed from the slot and replaced.
     */
    slot_id: string;
}

/**
 * The query parameters for the *Update Guest Star Slot* endpoint.
 *
 * @remarks Allows a user to update the assigned slot for a particular user within the active Guest Star session.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#update-guest-star-slot
 */
export interface RESTPatchGuestStarSlotQueryParams {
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
     * The ID of the Guest Star session in which to update slot settings.
     */
    session_id: string;
    /**
     * The slot assignment previously assigned to a user.
     */
    source_slot_id: string;
    /**
     * The slot to move this user assignment to.
     *
     * @remarks If the destination slot is occupied, the user assigned will be swapped into *source_slot_id*.
     */
    destination_slot_id: string;
}

/**
 * The query parameters for the *Delete Guest Star Slot* endpoint.
 *
 * @remarks Allows a caller to remove a slot assignment from a user participating in an active Guest Star session. This
 * revokes their access to the session immediately and disables their access to publish or subscribe to media within the
 * session.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#delete-guest-star-slot
 */
export interface RESTDeleteGuestStarSlotQueryParams {
    /**
     * The ID of the broadcaster running the Guest Star session.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the Guest Star session in which to remove the slot assignment.
     */
    session_id: string;
    /**
     * The Twitch User ID corresponding to the guest to remove from the session.
     */
    guest_id: string;
    /**
     * The slot ID representing the slot assignment to remove from the session.
     */
    slot_id: string;
    /**
     * Flag signaling that the guest should be reinvited to the session, sending them back to the invite queue.
     */
    should_reinvite_guest?: boolean;
}

/**
 * The query parameters for the *Update Guest Star Slot Settings* endpoint.
 *
 * @remarks Allows a user to update slot settings for a particular guest within a Guest Star session, such as allowing
 * the user to share audio or video within the call as a host. These settings will be broadcasted to all subscribers
 * which control their view of the guest in that slot. One or more of the optional parameters to this API can be
 * specified at any time.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star#update-guest-star-slot-settings
 */
export interface RESTPatchGuestStarSlotSettingsQueryParams {
    /**
     * The ID of the broadcaster running the Guest Star session.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the Guest Star session in which to update a slot's settings.
     */
    session_id: string;
    /**
     * The slot assignment that has previously been assigned to a user.
     */
    slot_id: string;
    /**
     * Flag indicating whether the slot is allowed to share their audio with the rest of the session.
     *
     * @remarks If false, the slot will be muted in any views containing the slot.
     */
    is_audio_enabled?: boolean;
    /**
     * Flag indicating whether the slot is allowed to share their video with the rest of the session.
     *
     * @remarks If false, the slot will have no video shared in any views containing the slot.
     */
    is_video_enabled?: boolean;
    /**
     * Flag indicating whether the user assigned to this slot is visible/can be heard from any public subscriptions.
     *
     * @remarks Generally, this determines whether the slot is enabled in any broadcasting software integrations.
     */
    is_live?: boolean;
}
