import type {EventBroadcaster, EventUser} from "../common";

/**
 * The `channel.unban_request.create` subscription type sends a notification when a user creates an unban request.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban-request-create
 */
export interface ChannelUnbanRequestCreateEvent extends EventBroadcaster, EventUser {
    /**
     * The ID of the unban request.
     */
    id: string;
    /**
     * Message sent in the unban request.
     *
     * @remarks Is an empty string if the user didn't include a message.
     */
    text: string;
    /**
     * The UTC timestamp (in RFC3339 format) of when the unban request was created.
     *
     * @remarks Twitch sets it when it processes the new request, so it can be slightly later than the `created_at`
     * value that Get Unban Requests returns for the same request.
     */
    created_at: string;
}
