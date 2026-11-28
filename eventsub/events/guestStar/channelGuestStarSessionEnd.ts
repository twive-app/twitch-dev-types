import type {EventBroadcaster} from "../common";
import type {ChannelGuestStarHost} from "./common";

/**
 * The `channel.guest_star_session.end` subscription type sends a notification when a running Guest Star session is
 * ended by the host, or automatically by the system.
 *
 * @remarks Twitch sends the notification for the host's channel and for the channel of each other broadcaster
 * collaborating with the host when the session ends.
 * Use `host_user_id` to identify the host.
 * Notifications about the same session share a `session_id`.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-session-end
 */
export interface ChannelGuestStarSessionEndEvent extends EventBroadcaster, ChannelGuestStarHost {
    /**
     * The ID of the session that ended.
     *
     * @remarks It matches the `session_id` in the session's `channel.guest_star_session.begin` notification.
     * A later session can have the same ID.
     */
    session_id: string;
    /**
     * RFC3339 timestamp indicating the time the session began.
     */
    started_at: string;
    /**
     * RFC3339 timestamp indicating the time the session ended.
     */
    ended_at: string;
}
