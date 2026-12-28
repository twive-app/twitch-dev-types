/**
 * The target of the message.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-pubsub-message
 */
export enum APIExtensionPubSubMessageTargets {
    /**
     * Sends the message to every viewer of the extension on the channel in *broadcaster_id*.
     */
    Broadcast = "broadcast",
    /**
     * Sends the message to every channel where your extension is active.
     *
     * @remarks Set *is_global_broadcast* to **true** and the JWT's `channel_id` field to *all*.
     */
    Global = "global",
}

/**
 * A whisper target in the format `whisper-<opaque_user_id>`.
 *
 * @remarks Sends the message to one viewer on the channel in *broadcaster_id*.
 * Use the viewer's opaque user ID, which is the `opaque_user_id` field in their JWT and the `userId` passed to the
 * onAuthorized callback.
 * @example "whisper-U123456789"
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-pubsub-message
 */
export type APIExtensionPubSubWhisperTarget = `whisper-${string}`;

/**
 * The request body for the *Send Extension PubSub Message* endpoint.
 *
 * @remarks Sends a message to one or more viewers.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-pubsub-message
 */
export interface RESTPostExtensionPubSubMessageRequestBody {
    /**
     * The target of the message.
     */
    target: (APIExtensionPubSubMessageTargets|APIExtensionPubSubWhisperTarget)[];
    /**
     * The ID of the broadcaster to send the message to.
     *
     * @remarks This field is required if *is_global_broadcast* is **false**.
     * Don't include this field if *is_global_broadcast* is set to **true**.
     */
    broadcaster_id?: string;
    /**
     * A Boolean value that determines whether the message should be sent to all channels where your extension is
     * active.
     *
     * @remarks Set to **true** if the message should be sent to all channels.
     * The default is **false**.
     */
    is_global_broadcast?: boolean;
    /**
     * The message to send.
     *
     * @remarks The message can be a plain-text string or a string-encoded JSON object.
     * The message is limited to a maximum of 5 KB.
     * Every message is delivered with the content type `application/json`, even if it's plain text.
     */
    message: string;
}
