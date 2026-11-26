/**
 * The query parameters for the *Send Extension Chat Message* endpoint.
 *
 * @remarks Sends a message to the specified broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-chat-message
 */
export interface RESTPostExtensionChatMessageQueryParams {
    /**
     * The ID of the broadcaster that has activated the extension.
     */
    broadcaster_id: string;
}

/**
 * The request body for the *Send Extension Chat Message* endpoint.
 *
 * @remarks Sends a message to the specified broadcaster's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-chat-message
 */
export interface RESTPostExtensionChatMessageRequestBody {
    /**
     * The message.
     *
     * @remarks The message may contain a maximum of 280 characters.
     */
    text: string;
    /**
     * The ID of the extension that's sending the chat message.
     */
    extension_id: string;
    /**
     * The extension's version number.
     */
    extension_version: string;
}
