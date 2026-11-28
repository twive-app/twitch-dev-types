import type {EventBroadcaster} from "../common";

/**
 * This event sends a notification when one of the following settings changes in the broadcaster's chat room: emote-only
 * mode, followers-only mode or how long users must have followed, slow mode or its wait time, subscriber-only mode, or
 * unique chat mode.
 *
 * @remarks You receive one notification for each of these settings that changes, so an update that changes several of
 * them at once sends several notifications.
 * Each notification contains the current values of all of these settings, not only the setting that changed.
 * Notifications are not sent when _only_ the non-moderator chat delay was changed, or when an update is performed that
 * sets a setting to the value it already had.
 * If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's chat join
 * limits.
 * The user in *user_id* must be able to join the broadcaster's chat room.
 * If that user is banned from the channel, or either account is suspended, the subscription request fails with **403
 * Forbidden**, and an existing subscription is revoked.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-settings-update
 */
export interface ChannelChatSettingsUpdateEvent extends EventBroadcaster {
    /**
     * A Boolean value that determines whether chat messages must contain only emotes.
     *
     * @remarks True if only messages that are 100% emotes are allowed; otherwise false.
     */
    emote_mode: boolean;
    /**
     * A Boolean value that determines whether the broadcaster restricts the chat room to followers only, based on how
     * long they've followed.
     *
     * @remarks True if the broadcaster restricts the chat room to followers only; otherwise false.
     * See `follower_mode_duration_minutes` for how long the followers must have followed the broadcaster to participate
     * in the chat room.
     */
    follower_mode: boolean;
    /**
     * The length of time, in minutes, that the followers must have followed the broadcaster to participate in the chat
     * room.
     *
     * @remarks See `follower_mode`.
     * Null if `follower_mode` is false.
     */
    follower_mode_duration_minutes: number|null;
    /**
     * A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to
     * send messages.
     *
     * @remarks Is true, if the broadcaster applies a delay; otherwise, false.
     * See `slow_mode_wait_time_seconds` for the delay.
     */
    slow_mode: boolean;
    /**
     * The amount of time, in seconds, that users need to wait between sending messages.
     *
     * @remarks See `slow_mode`.
     * Null if `slow_mode` is false.
     */
    slow_mode_wait_time_seconds: number|null;
    /**
     * A Boolean value that determines whether only users that subscribe to the broadcaster's channel can talk in the
     * chat room.
     *
     * @remarks True if the broadcaster restricts the chat room to subscribers only; otherwise false.
     */
    subscriber_mode: boolean;
    /**
     * A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat
     * room.
     *
     * @remarks True if the broadcaster requires unique messages only; otherwise false.
     */
    unique_chat_mode: boolean;
}
