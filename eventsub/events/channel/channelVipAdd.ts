import type {EventBroadcaster, EventUser} from "../common";

/**
 * The `channel.vip.add` subscription type sends a notification when a VIP is added to the channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-vip-add
 */
export interface ChannelVIPAddEvent extends EventBroadcaster, EventUser {}
