import type {EventBroadcaster} from "../common";
import type {ChannelPredictionOutcome} from "./channelPredictionBegin";

/**
 * The `channel.prediction.progress` subscription type sends a notification when users participate in a Prediction on
 * the specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-progress
 */
export interface ChannelPredictionProgressEvent extends EventBroadcaster {
    /**
     * Channel Points Prediction ID.
     */
    id: string;
    /**
     * Title for the Channel Points Prediction.
     */
    title: string;
    /**
     * An array of outcomes for the Channel Points Prediction.
     *
     * @remarks Includes `top_predictors`.
     */
    outcomes: ChannelPredictionOutcome[];
    /**
     * The time the Channel Points Prediction started.
     */
    started_at: string;
    /**
     * The time the Channel Points Prediction will automatically lock.
     */
    locks_at: string;
}
