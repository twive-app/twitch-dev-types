import type {ChannelGoalBeginEvent} from "./channelGoalBegin";

/**
 * Notifies the subscriber when the specified broadcaster, or one of the broadcaster's editors, ends a goal.
 *
 * @remarks It's possible to receive Progress events after receiving the End event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-end
 */
export interface ChannelGoalEndEvent extends ChannelGoalBeginEvent {
    /**
     * A Boolean value that indicates whether the broadcaster achieved their goal.
     *
     * @remarks Is **true** if `current_amount` was greater than or equal to `target_amount` when the goal ended;
     * otherwise, **false**.
     * For **follow**, **subscription** and **subscription_count** goals, this is **false** if unfollows or
     * unsubscriptions brought `current_amount` back below `target_amount` before the goal ended.
     * Only the **channel.goal.end** event includes this field.
     */
    is_achieved: boolean;
    /**
     * The UTC timestamp in {@link https://datatracker.ietf.org/doc/html/rfc3339 RFC 3339} format, which indicates when
     * the broadcaster ended the goal.
     *
     * @remarks Only the **channel.goal.end** event includes this field.
     */
    ended_at: string;
}
