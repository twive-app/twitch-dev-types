import type {EventBroadcaster, EventUser} from "../common";

/**
 * The `channel.warning.acknowledge` subscription type sends a notification when a user acknowledges a warning they
 * received in the broadcaster's chat.
 *
 * @remarks The notification identifies the broadcaster and the user.
 * It doesn't include the warning's reason, the chat rules cited, or the moderator who issued it; to get those,
 * subscribe to `channel.warning.send`.
 * Only the warned user can acknowledge a warning, and only their acknowledgement sends this notification.
 * If the user is warned again before acknowledging, the new warning replaces the old one, so you receive a single
 * `channel.warning.acknowledge` notification even though you received a `channel.warning.send` notification for each
 * warning.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-warning-acknowledge
 */
export interface ChannelWarningAcknowledgeEvent extends EventBroadcaster, EventUser {}
