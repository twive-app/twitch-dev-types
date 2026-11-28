import type {EventBroadcaster} from "../common";

/**
 * Sends a notification when the specified broadcaster receives a Shoutout.
 *
 * @remarks This event isn't sent in all cases, such as when the Shoutout isn't posted to the broadcaster's activity
 * feed.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-shoutout-receive
 */
export interface ChannelShoutoutReceiveEvent extends EventBroadcaster {
    /**
     * An ID that identifies the broadcaster that sent the Shoutout.
     */
    from_broadcaster_user_id: string;
    /**
     * The broadcaster's login name.
     */
    from_broadcaster_user_login: string;
    /**
     * The broadcaster's display name.
     */
    from_broadcaster_user_name: string;
    /**
     * The number of users that were watching the from-broadcaster's stream at the time of the Shoutout.
     */
    viewer_count: number;
    /**
     * The UTC date and time (in RFC3339 format) of when the Shoutout was sent.
     */
    started_at: string;
}
