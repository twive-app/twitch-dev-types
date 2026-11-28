import type {ChannelGoalBeginEvent} from "./channelGoalBegin";

/**
 * Notifies the subscriber when the specified broadcaster's goal is updated.
 *
 * @remarks Most updates report progress, which could be positive (added followers) or negative (lost followers).
 * You also get this notification when the broadcaster or one of their editors changes the goal (for example, its
 * description or target amount) and when they end the goal, so a notification doesn't always mean that `current_amount`
 * changed.
 * It's possible to receive Progress events before receiving the Begin event.
 * When the broadcaster or one of their editors ends a goal, you receive a Progress event as well as the End event, in
 * either order.
 * The broadcaster can have more than one active goal at a time, for example a follower goal, a subscription goal, and a
 * Bits goal.
 * You receive Progress events for each of them, so use the event's `id` field, which identifies the goal, to tell which
 * goal an event is for.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-progress
 */
export interface ChannelGoalProgressEvent extends ChannelGoalBeginEvent {}
