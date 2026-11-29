import type {EventBroadcaster, EventUser} from "../common";

/**
 * The `channel.moderator.add` subscription type sends a notification when a user is given moderator privileges on a
 * specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderator-add
 */
export interface ChannelModeratorAddEvent extends EventBroadcaster, EventUser {}
