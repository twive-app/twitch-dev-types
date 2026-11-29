import type {EventBroadcaster, EventUser} from "../common";

/**
 * The `channel.follow` subscription type sends a notification when a specified channel receives a follow.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-follow
 */
export interface ChannelFollowEvent extends EventUser, EventBroadcaster {
    /**
     * RFC3339 timestamp of when the follow occurred.
     */
    followed_at: string;
}
