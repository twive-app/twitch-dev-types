import type {EventBroadcaster, EventModerator, EventUser} from "../common";

/**
 * The `channel.warning.send` subscription type sends a notification when a warning is sent to a user.
 *
 * @remarks Broadcasters and moderators can see the warning's details.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-warning-send
 */
export interface ChannelWarningSendEvent extends EventBroadcaster, EventModerator, EventUser {
    /**
     * The reason given for the warning.
     *
     * @remarks Is **null** if the warning doesn't include a custom reason, in which case `chat_rules_cited` lists at
     * least one rule.
     */
    reason: string|null;
    /**
     * The chat rules cited for the warning.
     *
     * @remarks Is **null** if the warning doesn't cite any rules (it's never an empty array), in which case `reason` is
     * set.
     */
    chat_rules_cited: string[]|null;
}
