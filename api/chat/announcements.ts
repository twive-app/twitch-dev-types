/**
 * The color used to highlight the announcement.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-announcement
 */
export enum APIChatAnnouncementColor {
    /**
     * Highlights the announcement in blue.
     */
    Blue = "blue",
    /**
     * Highlights the announcement in green.
     */
    Green = "green",
    /**
     * Highlights the announcement in orange.
     */
    Orange = "orange",
    /**
     * Highlights the announcement in purple.
     */
    Purple = "purple",
    /**
     * Highlights the announcement in the channel's accent color.
     *
     * @remarks This is the default value.
     */
    Primary = "primary",
}

/**
 * The query parameters for the *Send Chat Announcement* endpoint.
 *
 * @remarks Sends an announcement to the broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-announcement
 */
export interface RESTPostChatAnnouncementQueryParams {
    /**
     * The ID of the broadcaster that owns the chat room to send the announcement to.
     */
    broadcaster_id: string;
    /**
     * The ID of a user who has permission to moderate the broadcaster's chat room, or the broadcaster's ID if they're
     * sending the announcement.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * The request body for the *Send Chat Announcement* endpoint.
 *
 * @remarks Sends an announcement to the broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-announcement
 */
export interface RESTPostChatAnnouncementRequestBody {
    /**
     * The announcement to make in the broadcaster's chat room.
     *
     * @remarks Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are
     * truncated.
     */
    message: string;
    /**
     * The color used to highlight the announcement.
     */
    color?: APIChatAnnouncementColor;
    /**
     * **NOTE:** This parameter can only be set when utilizing an App Access Token.
     *
     * @remarks It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.
     * Determines if the chat announcement is sent only to the source channel (defined by *broadcaster_id*) during a
     * shared chat session.
     * This has no effect if the announcement is not sent during a shared chat session.
     * The default value when using an App Access Token is **true**.
     * If you prefer to send an announcement to all channels in a shared chat session, set this parameter to **false**.
     */
    for_source_only?: boolean;
}
