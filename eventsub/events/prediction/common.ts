import type {EventUser} from "../common";

/**
 * The colors of a prediction outcome.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-begin
 */
export enum ChannelPredictionOutcomeColor {
    /**
     * Pink.
     */
    Pink = "pink",
    /**
     * Blue.
     */
    Blue = "blue",
}

/**
 * A user who used Channel Points on the outcome.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-end
 */
export interface ChannelPredictionOutcomeTopPredictor extends EventUser {
    /**
     * The number of Channel Points paid out to the user, including the Channel Points they used.
     *
     * @remarks This value is **0** if the outcome did not win or if the Prediction was canceled and Channel Points were
     * refunded.
     */
    channel_points_won: number|null;
    /**
     * The number of Channel Points used to participate in the Prediction.
     */
    channel_points_used: number;
}

/**
 * An outcome of the Channel Points Prediction.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-end
 */
export interface ChannelPredictionOutcome {
    /**
     * The outcome ID.
     */
    id: string;
    /**
     * The outcome title.
     */
    title: string;
    /**
     * The color for the outcome.
     *
     * @remarks Valid values are **blue** and **pink**.
     * If the Prediction has two outcomes, one is **blue** and the other is **pink**.
     * If it has more than two outcomes, all of them are **blue**.
     */
    color: ChannelPredictionOutcomeColor;
    /**
     * The number of users who chose this outcome.
     *
     * @remarks This includes viewers who took part without spending Channel Points, which happens where Channel Points
     * can't be used on Predictions.
     */
    users: number;
    /**
     * The total number of Channel Points used on this outcome.
     */
    channel_points: number;
    /**
     * An array of the users who used the most Channel Points on this outcome, highest first.
     *
     * @remarks A viewer who took part without spending Channel Points can appear with a `channel_points_used` of **0**.
     */
    top_predictors: ChannelPredictionOutcomeTopPredictor[];
}
