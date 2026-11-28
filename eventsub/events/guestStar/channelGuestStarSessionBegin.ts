import type {EventBroadcaster} from "../common";

/**
 * The `channel.guest_star_session.begin` subscription type sends a notification when a new Guest Star session begins on
 * the broadcaster's channel.
 *
 * @remarks A session begins when the host starts one.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-session-begin
 */
export interface ChannelGuestStarSessionBeginEvent extends EventBroadcaster {
    /**
     * ID representing the session that was started.
     *
     * @remarks A session that begins after an earlier one ended can have the same ID.
     */
    session_id: string;
    /**
     * RFC3339 timestamp indicating the time the session began.
     */
    started_at: string;
}
