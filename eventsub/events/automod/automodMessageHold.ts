import type {EventBroadcaster, EventUser} from "../common";
import type {AutomodMessage, AutomodMessageAutomod, AutomodMessageBlockedTerm, AutomodMessageReason} from "./common";

/**
 * Sends a notification when a chatter's message in the chat of the channel specified in *broadcaster_user_id* is held
 * for review.
 *
 * @remarks This includes messages held by AutoMod and messages held for other reasons, such as containing one of the
 * channel's public blocked terms; for those, `level` is **0**.
 * Messages that match any of the channel's private blocked terms or blocked links don't trigger a notification, even if
 * they also match public ones.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
 */
export interface AutomodMessageHoldEvent extends EventBroadcaster, EventUser {
    /**
     * The ID of the message that was flagged by AutoMod.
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
     * The UTC date and time (in RFC3339 format) of when Twitch received the chat message.
     */
    held_at: string;
}

/**
 * The `automod.message.hold` subscription type notifies a user if a message was caught by AutoMod for review.
 *
 * @remarks Messages that match any of the channel's private blocked terms or blocked links don't trigger a
 * notification, even if they also match public ones.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold-v2
 */
export interface AutomodMessageHoldEventV2 extends EventBroadcaster, EventUser {
    /**
     * The ID of the held message.
     */
    message_id: string;
    /**
     * The body of the message.
     */
    message: AutomodMessage;
    /**
     * The UTC date and time (in RFC3339 format) of when Twitch received the chat message.
     */
    held_at: string;
    /**
     * The reason the message was held.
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
