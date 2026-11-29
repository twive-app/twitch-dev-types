import type {RESTResponseBody} from "../common";

/**
 * The query parameters for the *Delete Chat Messages* endpoint.
 *
 * @remarks Removes a single chat message or all chat messages from the broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#delete-chat-messages
 */
export interface RESTDeleteChatMessagesQueryParams {
    /**
     * The ID of the broadcaster that owns the chat room to remove messages from.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the message to remove.
     *
     * @remarks The `id` tag in the {@link https://dev.twitch.tv/docs/chat/irc#privmsg-tags PRIVMSG} tag contains the
     * message's ID.
     * The message must have been created within the last 6 hours, must not belong to the broadcaster and must not
     * belong to another moderator.
     * If you don't specify this parameter, the request removes all messages in the broadcaster's chat room.
     */
    message_id?: string;
}

/**
 * Information about the warning.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#warn-chat-user
 */
export interface APIWarnedChatUser {
    /**
     * The ID of the channel in which the warning will take effect.
     */
    broadcaster_id: string;
    /**
     * The ID of the warned user.
     */
    user_id: string;
    /**
     * The ID of the user who applied the warning.
     */
    moderator_id: string;
    /**
     * The reason provided for warning.
     */
    reason: string;
}

/**
 * The query parameters for the *Warn Chat User* endpoint.
 *
 * @remarks Warns a user in the specified broadcaster's chat room, preventing them from chat interaction until the
 * warning is acknowledged.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#warn-chat-user
 */
export interface RESTPostWarnChatUserQueryParams {
    /**
     * The ID of the channel in which the warning will take effect.
     */
    broadcaster_id: string;
    /**
     * The ID of the twitch user who requested the warning.
     */
    moderator_id: string;
}

/**
 * An object that contains information about the warning.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#warn-chat-user
 */
export interface RESTPostWarnChatUserRequestBodyData {
    /**
     * The ID of the twitch user to be warned.
     */
    user_id: string;
    /**
     * A custom reason for the warning.
     *
     * @remarks **Max 500 chars.**
     */
    reason: string;
}

/**
 * The request body for the *Warn Chat User* endpoint.
 *
 * @remarks Warns a user in the specified broadcaster's chat room, preventing them from chat interaction until the
 * warning is acknowledged.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#warn-chat-user
 */
export interface RESTPostWarnChatUserRequestBody {
    /**
     * An object that contains information about the warning.
     */
    data: RESTPostWarnChatUserRequestBodyData;
}

/**
 * A list that contains information about the warning.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#warn-chat-user
 */
export interface RESTPostWarnChatUserResponseBody extends RESTResponseBody<APIWarnedChatUser> {}
