import type {EventBroadcaster} from "../common";
import type {ChannelPredictionOutcome} from "./channelPredictionBegin";

/**
 * The statuses of an ended prediction.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-end
 */
export enum ChannelPredictionEndStatus {
    /**
     * The prediction was resolved and the Channel Points were paid out.
     */
    Resolved = "resolved",
    /**
     * The prediction was canceled and the Channel Points were refunded.
     */
    Canceled = "canceled",
}

/**
 * The `channel.prediction.end` subscription type sends a notification when a Prediction ends on the specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-end
 */
export interface ChannelPredictionEndEvent extends EventBroadcaster {
    /**
     * Channel Points Prediction ID.
     */
    id: string;
    /**
     * Title for the Channel Points Prediction.
     */
    title: string;
    /**
     * ID of the winning outcome.
     *
     * @remarks If `status` is **canceled**, this is an empty string.
     */
    winning_outcome_id: string;
    /**
     * An array of outcomes for the Channel Points Prediction.
     *
     * @remarks Includes `top_predictors`.
     */
    outcomes: ChannelPredictionOutcome[];
    /**
     * The status of the Channel Points Prediction.
     *
     * @remarks Valid values are **resolved** and **canceled**.
     */
    status: ChannelPredictionEndStatus;
    /**
     * The time the Channel Points Prediction started.
     */
    started_at: string;
    /**
     * The time the Channel Points Prediction ended.
     */
    ended_at: string;
}
