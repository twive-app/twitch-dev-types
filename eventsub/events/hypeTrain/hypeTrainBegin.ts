import type {EventBroadcaster} from "../common";
import type {HypeTrainTopContribution} from "./common";

/**
 * The type of the Hype Train.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-begin
 */
export enum HypeTrainType {
    /**
     * A Treasure Train.
     */
    Treasure = "treasure",
    /**
     * A Golden Kappa Train.
     */
    GoldenKappa = "golden_kappa",
    /**
     * A Mythic Train.
     */
    Mythic = "mythic",
    /**
     * A regular Hype Train.
     */
    Regular = "regular",
}

/**
 * The `channel.hype_train.begin` subscription type sends a notification when a Hype Train begins on the specified
 * channel.
 *
 * @remarks The contributions that started the Hype Train are included in this notification's `total`, `progress`, and
 * `top_contributions`; no `channel.hype_train.progress` notifications are sent for them.
 * EventSub does not make strong assurances about the order of message delivery, so it is possible to receive
 * `channel.hype_train.progress` notifications before you receive the corresponding `channel.hype_train.begin`
 * notification.
 * After the Hype Train begins, new contributions to it cause `channel.hype_train.progress` notifications to be sent.
 * Contributions made close together may be reported in a single notification.
 * When the Hype Train is over, `channel.hype_train.end` is emitted.
 * For a shared Hype Train, each participating broadcaster that has Hype Trains enabled gets its own notification, with
 * that broadcaster in `broadcaster_user_id` and the same `id`.
 * A broadcaster whose channel joins a shared chat session while a shared Hype Train is in progress also gets this
 * notification when the channel joins.
 * In that case, `started_at` is when the shared Hype Train started, and `level`, `total`, and `progress` reflect the
 * train's current state.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-begin
 */
export interface HypeTrainBeginEvent extends EventBroadcaster {
    /**
     * The Hype Train ID.
     */
    id: string;
    /**
     * Total points contributed to the Hype Train.
     */
    total: number;
    /**
     * The number of points contributed to the Hype Train at the current level.
     */
    progress: number;
    /**
     * The number of points required to reach the next level.
     */
    goal: number;
    /**
     * For each contribution type used, the contributor with the most points, counting only the contributions that
     * started the Hype Train.
     *
     * @remarks There is one entry per contribution type, in no particular order.
     * For a shared Hype Train, only contributions made in this broadcaster's channel count, so the array may be empty.
     */
    top_contributions: HypeTrainTopContribution[];
    /**
     * The current level of the Hype Train.
     */
    level: number;
    /**
     * The level of the highest-scoring earlier Hype Train on this broadcaster's channel that wasn't shared.
     *
     * @remarks For a shared Hype Train, the level of the highest-scoring earlier shared Hype Train that this
     * broadcaster's channel contributed to.
     * The level is based on that Hype Train's total points and this Hype Train's level goals.
     * Is **1** if there's no such Hype Train.
     */
    all_time_high_level: number;
    /**
     * The total points of the highest-scoring earlier Hype Train on this broadcaster's channel that wasn't shared.
     *
     * @remarks For a shared Hype Train, the total points of the highest-scoring earlier shared Hype Train that this
     * broadcaster's channel contributed to.
     * Is **0** if there's no such Hype Train.
     */
    all_time_high_total: number;
    /**
     * Non-null for a shared Hype Train.
     *
     * @remarks The broadcasters whose channels have contributed to the shared Hype Train, in no particular order.
     * When the Hype Train begins, only the channels where the contributions that started it were made are listed, so
     * other participating broadcasters, including the one this notification is for, may be missing.
     */
    shared_train_participants: EventBroadcaster[]|null;
    /**
     * The time when the Hype Train started.
     */
    started_at: string;
    /**
     * The time when the Hype Train expires.
     *
     * @remarks The expiration is extended when the Hype Train reaches a new level.
     */
    expires_at: string;
    /**
     * The type of the Hype Train.
     */
    type: HypeTrainType;
    /**
     * Indicates if the Hype Train is shared.
     *
     * @remarks When **true**, `shared_train_participants` lists the broadcasters whose channels have contributed to it.
     */
    is_shared_train: boolean;
}
