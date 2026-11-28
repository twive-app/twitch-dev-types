import type {EventBroadcaster} from "../common";
import type {ChannelPollBitsVoting, ChannelPollChannelPointsVoting, ChannelPollChoice} from "./channelPollBegin";

/**
 * The `channel.poll.progress` subscription type sends a notification when users respond to a poll on the specified
 * channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-progress
 */
export interface ChannelPollProgressEvent extends EventBroadcaster {
    /**
     * ID of the poll.
     */
    id: string;
    /**
     * Question displayed for the poll.
     */
    title: string;
    /**
     * An array of choices for the poll.
     *
     * @remarks Includes vote counts.
     */
    choices: ChannelPollChoice[];
    /**
     * Not supported.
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
