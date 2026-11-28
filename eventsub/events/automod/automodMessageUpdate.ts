import type {EventBroadcaster, EventModerator, EventUser} from "../common";
import type {AutomodMessage, AutomodMessageAutomod, AutomodMessageBlockedTerm, AutomodMessageReason} from "./common";

/**
 * The message's status.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-update
 */
export enum AutomodMessageUpdateStatus {
    /**
     * A moderator or the broadcaster allowed the message.
     */
    Approved = "approved",
    /**
     * A moderator or the broadcaster denied the message.
     */
    Denied = "denied",
}

/**
 * The `automod.message.update` subscription type sends a notification when the broadcaster or a moderator approves or
 * denies a message that AutoMod held for review.
 *
 * @remarks No notification is sent when a held message expires.
 * A message can still be denied after it expires, and that sends a notification with `status` set to **denied**.
 * Messages that match any of the channel's private blocked terms or blocked links don't trigger a notification, even if
 * they also match public ones.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-update
 */
export interface AutomodMessageUpdateEvent extends EventBroadcaster, EventUser, EventModerator {
    /**
     * The ID of the message that was flagged by automod.
     */
    message_id: string;
    /**
     * The body of the message.
     */
    message: AutomodMessage;
    /**
     * The AutoMod category that caused the hold.
     */
    category: string;
    /**
     * The level of severity, from **1** to **4**, where **1** is the most severe.
     *
     * @remarks AutoMod holds a message when its level is at or below the channel's AutoMod level for that category.
     * Is **0** if the message was held for another reason, such as a blocked term.
     */
    level: 0|1|2|3|4;
    /**
     * The message's status.
     */
    status: AutomodMessageUpdateStatus;
    /**
     * The UTC date and time (in RFC3339 format) of when Twitch received the chat message.
     *
     * @remarks It doesn't change when the message is approved or denied.
     */
    held_at: string;
}

/**
 * The `automod.message.update` subscription type sends a notification when the broadcaster or a moderator approves or
 * denies a message that AutoMod held for review.
 *
 * @remarks No notification is sent when a held message expires.
 * A message can still be denied after it expires, and that sends a notification with `status` set to **denied**.
 * Messages that match any of the channel's private blocked terms or blocked links don't trigger a notification, even if
 * they also match public ones.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-update-v2
 */
export interface AutomodMessageUpdateEventV2 extends EventBroadcaster, EventUser, EventModerator {
    /**
     * The ID of the message that was flagged by automod.
     */
    message_id: string;
    /**
     * The body of the message.
     */
    message: AutomodMessage;
    /**
     * The message's status.
     */
    status: AutomodMessageUpdateStatus;
    /**
     * The UTC date and time (in RFC3339 format) of when Twitch received the chat message.
     *
     * @remarks It doesn't change when the message is approved or denied.
     */
    held_at: string;
    /**
     * The reason why the message was caught.
     */
    reason: AutomodMessageReason;
    /**
     * The details of the AutoMod check that caught the message.
     *
     * @remarks Is **null** unless `reason` is **automod**.
     */
    automod: AutomodMessageAutomod|null;
    /**
     * The details of the blocked terms or blocked links that caught the message.
     *
     * @remarks Is **null** unless `reason` is **blocked_term** or **blocked_link**.
     * At most one of `automod` and `blocked_term` is populated, even if the message also matched the other check.
     */
    blocked_term: AutomodMessageBlockedTerm|null;
}
