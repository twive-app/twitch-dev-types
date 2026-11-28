import type {EventBroadcaster, EventModerator} from "../common";

/**
 * Sends a notification when the broadcaster or one of the broadcaster's moderators activates Shield Mode.
 *
 * @remarks This event informs the subscriber that the broadcaster's moderation settings were changed based on the
 * broadcaster's Shield Mode configuration settings.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-shield-mode-begin
 */
export interface ChannelShieldModeBeginEvent extends EventBroadcaster, EventModerator {
    /**
     * The UTC timestamp (in RFC3339 format) of when the moderator activated Shield Mode.
     *
     * @remarks The object includes this field only for **channel.shield_mode.begin** events.
     */
    started_at: string;
}
