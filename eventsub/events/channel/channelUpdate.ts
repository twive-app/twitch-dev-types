import type {EventBroadcaster} from "../common";

/**
 * The `channel.update` subscription type sends a notification when the category, title, {@link
 * https://safety.twitch.tv/s/article/Content-Classification-Guidelines content classification labels}, or broadcast
 * language of the broadcaster's channel changes.
 *
 * @remarks Changes made by the broadcaster, by one of their editors, or by Twitch (for example, when Twitch applies the
 * **MatureGame** label because the channel's category is a mature-rated game) all send notifications.
 * A single update can send more than one notification.
 * Label changes and changes to the channel's other properties are sent separately, and a category change can be
 * followed by a label change that Twitch makes.
 * Each notification contains all the channel's values as of when Twitch prepared it and doesn't say which property
 * changed.
 * To get the channel's current values, use Get Channel Information.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-update
 */
export interface ChannelUpdateEvent extends EventBroadcaster {
    /**
     * The channel's stream title.
     *
     * @remarks Is an empty string if the broadcaster hasn't set a title.
     */
    title: string;
    /**
     * The channel's broadcast language, as a lowercase language code.
     *
     * @remarks This is usually an ISO 639-1 two-letter code, such as **en**, but can also be **asl**, **zh-hk**, or
     * **other**.
     * Is an empty string if no broadcast language is set.
     */
    language: string;
    /**
     * The ID of the channel's category.
     *
     * @remarks Is an empty string if the channel has no category, for example after the broadcaster removes it.
     */
    category_id: string;
    /**
     * The name of the channel's category.
     *
     * @remarks Is an empty string if the channel has no category.
     */
    category_name: string;
    /**
     * Array of content classification label IDs currently applied on the Channel.
     *
     * @remarks To retrieve a list of all possible IDs, use the Get Content Classification Labels API endpoint.
     */
    content_classification_labels: string[];
}
