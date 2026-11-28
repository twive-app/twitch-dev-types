/**
 * The broadcaster fields that many event payloads contain.
 *
 * @remarks Usually the broadcaster specified in the subscription condition.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export interface EventBroadcaster {
    /**
     * The broadcaster's user ID.
     */
    broadcaster_user_id: string;
    /**
     * The broadcaster's user login.
     */
    broadcaster_user_login: string;
    /**
     * The broadcaster's display name.
     */
    broadcaster_user_name: string;
}

/**
 * The user fields that many event payloads contain.
 *
 * @remarks Which user this is depends on the event, for example the chatter, the follower or the banned user.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export interface EventUser {
    /**
     * The user's ID.
     */
    user_id: string;
    /**
     * The user's login.
     */
    user_login: string;
    /**
     * The user's display name.
     */
    user_name: string;
}

/**
 * The moderator fields that many event payloads contain.
 *
 * @remarks The broadcaster or one of the broadcaster's moderators that performed the action.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export interface EventModerator {
    /**
     * The moderator's user ID.
     */
    moderator_user_id: string;
    /**
     * The moderator's user login.
     */
    moderator_user_login: string;
    /**
     * The moderator's display name.
     */
    moderator_user_name: string;
}
