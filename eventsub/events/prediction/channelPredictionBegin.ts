import type {EventBroadcaster} from "../common";
import type {ChannelPredictionOutcome} from "./common";

/**
 * The `channel.prediction.begin` subscription type sends a notification when a Prediction begins on the specified
 * channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-begin
 */
export interface ChannelPredictionBeginEvent extends EventBroadcaster {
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
     */
    outcomes: Omit<ChannelPredictionOutcome, "users"|"channel_points"|"top_predictors">[];
    /**
     * The time the Channel Points Prediction started.
     */
    started_at: string;
    /**
     * The time the Channel Points Prediction will automatically lock.
     */
    locks_at: string;
}
