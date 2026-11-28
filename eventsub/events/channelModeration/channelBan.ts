import type {EventBroadcaster, EventModerator, EventUser} from "../common";

/**
 * The `channel.ban` subscription type sends a notification when a viewer is timed out or banned from the specified
 * channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-ban
 */
export interface ChannelBanEvent extends EventUser, EventBroadcaster, EventModerator {
    /**
     * The reason behind the ban.
     *
     * @remarks Is an empty string if the ban or timeout has no reason.
     */
    reason: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the user was banned or put in a timeout.
     */
    banned_at: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the timeout ends.
     *
     * @remarks Is **null** if the user was banned instead of put in a timeout.
     */
    ends_at: string|null;
    /**
     * Indicates whether the ban is permanent (true) or a timeout (false).
     *
     * @remarks If true, `ends_at` will be null.
     */
    is_permanent: boolean;
}
