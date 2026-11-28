import type {EventBroadcaster} from "../common";
import type {ChannelPollBitsVoting, ChannelPollChannelPointsVoting, ChannelPollChoice} from "./channelPollBegin";

/**
 * The status of the poll.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-end
 */
export enum ChannelPollEndStatus {
    /**
     * The poll ran for its full duration.
     */
    Completed = "completed",
    /**
     * The poll was ended before its scheduled end.
     */
    Terminated = "terminated",
    /**
     * The poll was archived and is no longer visible on the channel.
     *
     * @remarks Also sent shortly after a **completed** or **terminated** notification for the same poll.
     */
    Archived = "archived",
}

/**
 * The `channel.poll.end` subscription type sends a notification when a poll ends on the specified channel.
 *
 * @remarks You can receive two notifications for the same poll.
 * When a poll ends on schedule or is ended early, you receive a notification with `status` set to **completed** or
 * **terminated**.
 * Shortly afterward the poll is archived, and you receive a second notification for the same poll `id` with `status`
 * set to **archived** and the same vote counts.
 * If a poll is archived while it's still running, for example by calling End Poll with *status* set to **ARCHIVED**,
 * you receive only the **archived** notification.
 * Use the poll `id` to avoid processing a poll more than once.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-end
 */
export interface ChannelPollEndEvent extends EventBroadcaster {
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
     * The status of the poll.
     */
    status: ChannelPollEndStatus;
    /**
     * The time the poll started.
     */
    started_at: string;
    /**
     * The time the poll ended.
     */
    ended_at: string;
}
