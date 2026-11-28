import type {EventBroadcaster, EventModerator, EventUser} from "../common";

/**
 * The `channel.unban` subscription type sends a notification when a viewer is unbanned from the specified channel, or
 * when a viewer's timeout is removed before it ends.
 *
 * @remarks A timeout that ends on its own doesn't send a notification.
 * The event doesn't say whether a ban or a timeout was removed.
 * To tell them apart, use channel.moderate, whose `action` is **unban** or **untimeout**.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban
 */
export interface ChannelUnbanEvent extends EventUser, EventBroadcaster, EventModerator {}
