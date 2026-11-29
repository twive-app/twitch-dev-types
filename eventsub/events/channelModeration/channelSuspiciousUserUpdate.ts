import type {EventBroadcaster, EventModerator, EventUser} from "../common";

/**
 * The status set for the suspicious user.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export enum ChannelSuspiciousUserLowTrustStatus {
    /**
     * The user's suspicious user status was removed.
     */
    NoTreatment = "no_treatment",
    /**
     * The user is being monitored.
     *
     * @remarks Their messages appear in chat.
     */
    ActiveMonitoring = "active_monitoring",
    /**
     * The user is restricted.
     *
     * @remarks Their messages are withheld from chat.
     */
    Restricted = "restricted",
}

/**
 * The `channel.suspicious_user.update` subscription type sends a notification when the broadcaster or one of their
 * moderators manually changes a user's suspicious user status in the broadcaster's channel: marking the user as
 * monitored or restricted, or removing the status.
 *
 * @remarks For example, calling Add Suspicious Status to Chat User or Remove Suspicious Status From Chat User sends
 * this notification.
 * Twitch doesn't send it when it changes a user's status automatically, such as when it detects a likely ban evader or
 * the user is banned in a channel that shares bans with this one.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-update
 */
export interface ChannelSuspiciousUserUpdateEvent extends EventBroadcaster, EventModerator, EventUser {
    /**
     * The suspicious user status that the broadcaster or moderator set for the user.
     */
    low_trust_status: ChannelSuspiciousUserLowTrustStatus;
}
