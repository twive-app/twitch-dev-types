import type {EventBroadcaster} from "../common";

/**
 * The `stream.offline` subscription type sends a notification when the specified broadcaster stops a stream.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/stream#stream-offline
 */
export interface StreamOfflineEvent extends EventBroadcaster {
    /**
     * The id of the stream.
     */
    id: string;
}
