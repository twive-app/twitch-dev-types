import type {EventBroadcaster, EventModerator} from "../common";

/**
 * Sends a notification when the broadcaster or one of the broadcaster's moderators deactivates Shield Mode.
 *
 * @remarks This event informs the subscriber that the broadcaster's moderation settings were changed back to the
 * broadcaster's previous moderation settings.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-shield-mode-end
 */
export interface ChannelShieldModeEndEvent extends EventBroadcaster, EventModerator {
    /**
     * The UTC timestamp (in RFC3339 format) of when the moderator deactivated Shield Mode.
     *
     * @remarks The object includes this field only for **channel.shield_mode.end** events.
     */
    ended_at: string;
}
