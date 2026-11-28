import type {EventBroadcaster} from "../common";
import type {ChannelPredictionOutcome} from "./channelPredictionBegin";

/**
 * The `channel.prediction.lock` subscription type sends a notification when a Prediction is locked on the specified
 * channel, either manually or automatically when its prediction window ends.
 *
 * @remarks A Prediction that is resolved or canceled while it's still active is never locked, so no lock notification
 * is sent for it.
 * The `users`, `channel_points`, and `top_predictors` values are the totals counted when the Prediction locked, and may
 * not include predictions made just before it locked.
 * The final totals are in the `channel.prediction.end` notification.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-lock
 */
export interface ChannelPredictionLockEvent extends EventBroadcaster {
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
     * The time the Channel Points Prediction was locked.
     */
    locked_at: string;
}
