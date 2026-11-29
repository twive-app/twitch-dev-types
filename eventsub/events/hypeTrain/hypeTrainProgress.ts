import type {HypeTrainBeginEvent} from "./hypeTrainBegin";

/**
 * The `channel.hype_train.progress` subscription type sends a notification when a Hype Train makes progress on the
 * specified channel.
 *
 * @remarks `channel.hype_train.progress` notifications are sent periodically while a Hype Train is making progress.
 * EventSub does not make strong assurances about the order of message delivery, so it is possible to receive
 * `channel.hype_train.progress` before you receive the corresponding `channel.hype_train.begin`.
 * When the Hype Train is over, `channel.hype_train.end` is emitted.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-progress
 */
export interface HypeTrainProgressEvent extends Omit<HypeTrainBeginEvent, "all_time_high_level"|"all_time_high_total"> {}
