/**
 * A choice of the poll.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-end
 */
export interface ChannelPollChoice {
    /**
     * ID for the choice.
     */
    id: string;
    /**
     * Text displayed for the choice.
     */
    title: string;
    /**
     * Not used; will be set to 0.
     */
    bits_votes: number;
    /**
     * Number of votes received via Channel Points.
     */
    channel_points_votes: number;
    /**
     * Total number of votes received for the choice across all methods of voting.
     */
    votes: number;
}

/**
 * The Bits voting settings for the poll.
 *
 * @deprecated
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-begin
 */
export interface ChannelPollBitsVoting {
    /**
     * Not used; will be set to **false**.
     */
    is_enabled: boolean;
    /**
     * Not used; will be set to 0.
     */
    amount_per_vote: number;
}

/**
 * The Channel Points voting settings for the poll.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-begin
 */
export interface ChannelPollChannelPointsVoting {
    /**
     * Indicates if Channel Points can be used for voting.
     */
    is_enabled: boolean;
    /**
     * Number of Channel Points required to vote once with Channel Points.
     */
    amount_per_vote: number;
}
