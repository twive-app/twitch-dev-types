import type {EventBroadcaster} from "../common";
import type {ChannelPollBitsVoting, ChannelPollChannelPointsVoting, ChannelPollChoice} from "./common";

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
    choices: Omit<ChannelPollChoice, "bits_votes"|"channel_points_votes"|"votes">[];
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
