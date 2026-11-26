/**
 * The target of the message.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-pubsub-message
 */
export enum APIExtensionPubSubMessageTargets {
    /**
     * Sends the message to all viewers of the broadcaster's channel.
     */
    Broadcast = "broadcast",
    /**
     * Sends the message to all channels where the extension is active.
     */
    Global = "global",
}

/**
 * A whisper target in the format `whisper-<user-id>`, where `<user-id>` is the ID of the user to send the message to.
 *
 * @example "whisper-123456789"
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
     */
    message: string;
}
