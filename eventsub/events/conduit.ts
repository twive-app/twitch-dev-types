import type {EventSubTransportMethod} from "../common";

/**
 * The `conduit.shard.disabled` subscription type sends a notification when a conduit shard that was **enabled** changes
 * to any other status, for example when the shard's WebSocket session disconnects or its webhook callback fails too
 * many notifications.
 *
 * @remarks You also will receive it when using Update Conduit Shards to assign a webhook to an enabled shard.
 * In this case, the shard's status will become **webhook_callback_verification_pending**, and no further notification
 * is sent if the callback then fails verification.
 * This event is not received for shards that weren't enabled (for example, a newly assigned webhook that fails callback
 * verification), or for shards removed because you reduced the conduit's shard count or deleted the conduit.
 * You can't create this subscription with the WebSocket transport.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/conduit#conduit-shard-disabled
 */
export interface ConduitShardDisabledEvent {
    /**
     * The ID of the conduit.
     */
    conduit_id: string;
    /**
     * The ID of the disabled shard.
     */
    shard_id: string;
    /**
     * The shard's new status.
     */
    status: ConduitShardDisabledStatus;
    /**
     * The shard's transport.
     *
     * @remarks If the shard was disabled because its WebSocket session disconnected or its webhook callback failed,
     * this is that transport.
     * If you assigned the shard a new webhook callback, this is the new callback.
     */
    transport: ConduitShardDisabledTransport;
}

/**
 * The shard's new status.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/conduit#conduit-shard-disabled
 */
export enum ConduitShardDisabledStatus {
    /**
     * The shard is pending verification of the specified callback URL.
     *
     * @remarks You get this status when you use Update Conduit Shards to assign a webhook callback to an enabled shard.
     */
    WebhookCallbackVerificationPending = "webhook_callback_verification_pending",
    /**
     * The specified callback URL failed verification.
     */
    WebhookCallbackVerificationFailed = "webhook_callback_verification_failed",
    /**
     * The notification delivery failure rate was too high.
     */
    NotificationFailuresExceeded = "notification_failures_exceeded",
    /**
     * The client closed the connection.
     */
    WebSocketDisconnected = "websocket_disconnected",
    /**
     * The client failed to respond to a ping message.
     */
    WebSocketFailedPingPong = "websocket_failed_ping_pong",
    /**
     * The client sent a non-pong message.
     */
    WebSocketReceivedInboundTraffic = "websocket_received_inbound_traffic",
    /**
     * The Twitch WebSocket server experienced an unexpected error.
     *
     * @remarks Please report this issue on {@link https://github.com/twitchdev/issues/ our issue tracker}.
     */
    WebSocketInternalError = "websocket_internal_error",
    /**
     * The Twitch WebSocket server timed out writing the message to the client.
     */
    WebSocketNetworkTimeout = "websocket_network_timeout",
    /**
     * The Twitch WebSocket server experienced a network error writing the message to the client.
     */
    WebSocketNetworkError = "websocket_network_error",
    /**
     * The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.
     */
    WebSocketFailedToReconnect = "websocket_failed_to_reconnect",
}

/**
 * The shard's transport.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/conduit#conduit-shard-disabled
 */
export interface ConduitShardDisabledTransport {
    /**
     * **websocket** or **webhook**
     */
    method: EventSubTransportMethod.WebSocket|EventSubTransportMethod.Webhook;
    /**
     * Webhook callback URL.
     *
     * @remarks Null if `method` is set to **websocket**.
     */
    callback: string|null;
    /**
     * WebSocket session ID.
     *
     * @remarks Null if `method` is set to **webhook**.
     */
    session_id: string|null;
    /**
     * Time that the WebSocket session connected.
     *
     * @remarks Null if `method` is set to **webhook**.
     */
    connected_at: string|null;
    /**
     * Time that the WebSocket session disconnected.
     *
     * @remarks Null if `method` is set to **webhook**.
     */
    disconnected_at: string|null;
}
