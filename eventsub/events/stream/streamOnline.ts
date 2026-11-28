import type {EventBroadcaster} from "../common";

/**
 * The types of a stream.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/stream#stream-online
 */
export enum StreamOnlineType {
    /**
     * A live stream.
     */
    Live = "live",
    /**
     * A playlist.
     */
    Playlist = "playlist",
    /**
     * A watch party.
     */
    WatchParty = "watch_party",
    /**
     * A premiere.
     */
    Premiere = "premiere",
    /**
     * A rerun.
     */
    Rerun = "rerun",
}

/**
 * The `stream.online` subscription type sends a notification when the specified broadcaster starts a stream.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/stream#stream-online
 */
export interface StreamOnlineEvent extends EventBroadcaster {
    /**
     * The id of the stream.
     */
    id: string;
    /**
     * The stream type.
     *
     * @remarks Valid values are: **live**, **playlist**, **watch_party**, **premiere**, **rerun**.
     */
    type: StreamOnlineType;
    /**
     * The timestamp at which the stream went online at.
     */
    started_at: string;
}
