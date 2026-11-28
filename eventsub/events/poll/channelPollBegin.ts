import type {EventBroadcaster} from "../common";

/**
 * A choice of the poll.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-begin
 */
export interface ChannelPollBeginChoice {
    /**
     * ID for the choice.
     */
    id: string;
    /**
     * Text displayed for the choice.
     */
    title: string;
}

/**
 * A choice of the poll, including its votes.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-end
 */
export interface ChannelPollChoice extends ChannelPollBeginChoice {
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

/**
 * The `channel.poll.begin` subscription type sends a notification when a poll begins on the specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-begin
 */
export interface ChannelPollBeginEvent extends EventBroadcaster {
    /**
     * ID of the poll.
     */
    id: string;
    /**
     * Question displayed for the poll.
     */
    title: string;
    /**
     * An array of the poll's choices.
     *
     * @remarks Each choice contains only its `id` and `title`.
     * Vote counts are sent in `channel.poll.progress` and `channel.poll.end` notifications.
     */
    choices: ChannelPollBeginChoice[];
    /**
     * Not supported.
     *
     * @deprecated Not supported.
     */
    bits_voting: ChannelPollBitsVoting;
    /**
     * The Channel Points voting settings for the poll.
     */
    channel_points_voting: ChannelPollChannelPointsVoting;
    /**
     * The time the poll started.
     */
    started_at: string;
    /**
     * The time the poll will end.
     */
    ends_at: string;
}
