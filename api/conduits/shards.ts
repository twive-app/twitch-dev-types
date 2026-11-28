import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * The shard status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduit-shards
 */
export enum APIConduitShardStatus {
    /**
     * The shard is enabled.
     */
    Enabled = "enabled",
    /**
     * The shard is pending verification of the specified callback URL.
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
     *
     * @remarks Clients may only send pong messages (and only in response to a ping message).
     */
    WebSocketReceivedInboundTraffic = "websocket_received_inbound_traffic",
    /**
     * The client failed to subscribe to events within the required time.
     */
    WebSocketConnectionUnused = "websocket_connection_unused",
    /**
     * The Twitch WebSocket server experienced an unexpected error.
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
 * The transport method.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduit-shards
 */
export enum APIConduitShardTransportMethod {
    /**
     * Notifications are sent to a webhook callback.
     */
    Webhook = "webhook",
    /**
     * Notifications are sent to a WebSocket session.
     */
    WebSocket = "websocket",
}

/**
 * The transport details used to send the notifications.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduit-shards
 */
export interface APIConduitShardTransport {
    /**
     * The transport method.
     */
    method: APIConduitShardTransportMethod;
    /**
     * The callback URL where the notifications are sent.
     *
     * @remarks Included only if method is set to `webhook`.
     */
    callback?: string;
    /**
     * An ID that identifies the WebSocket that notifications are sent to.
     *
     * @remarks Included only if method is set to `websocket`.
     */
    session_id?: string;
    /**
     * The UTC date and time that the WebSocket connection was established.
     *
     * @remarks Included only if method is set to `websocket`.
     */
    connected_at?: string;
    /**
     * 	The UTC date and time that the WebSocket connection was lost.
     *
     * @remarks Included only if method is set to `websocket`.
     */
    disconnected_at?: string;
}

/**
 * An item in the list of information about a conduit's shards.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduit-shards
 */
export interface APIConduitShard {
    /**
     * The shard ID.
     */
    id: string;
    /**
     * The shard status.
     *
     * @remarks The subscriber receives events only for enabled shards.
     */
    status: APIConduitShardStatus;
    /**
     * The transport details used to send the notifications.
     */
    transport: APIConduitShardTransport
}

/**
 * The query parameters for the *Get Conduit Shards* endpoint.
 *
 * @remarks Gets a lists of all shards for a conduit.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduit-shards
 */
export interface RESTGetConduitShardsQueryParams extends RESTPaginationQueryParams {
    /**
     * Conduit ID.
     */
    conduit_id: string;
    /**
     * Status to filter by.
     */
    status?: APIConduitShardStatus;
}

/**
 * List of information about a conduit's shards.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduit-shards
 */
export interface RESTGetConduitShardsResponseBody extends RESTPaginatedResponseBody<APIConduitShard> {}

/**
 * The transport details that you want Twitch to use when sending you notifications.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduit-shards
 */
export interface RESTPatchConduitShardTransportRequestBodyParam {
    /**
     * The transport method.
     */
    method: APIConduitShardTransportMethod;
    /**
     * The callback URL where the notifications are sent.
     *
     * @remarks The URL must use the HTTPS protocol and port 443.
     * See Processing an event.
     * Specify this field only if method is set to webhook.
     * **NOTE:** Redirects are not followed.
     */
    callback?: string;
    /**
     * The secret used to verify the signature.
     *
     * @remarks The secret must be an ASCII string that's a minimum of 10 characters long and a maximum of 100
     * characters long.
     * For information about how the secret is used, see Verifying the event message.
     * Specify this field only if method is set to webhook.
     */
    secret?: string;
    /**
     * An ID that identifies the WebSocket to send notifications to.
     *
     * @remarks When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message.
     * Specify this field only if method is set to websocket.
     */
    session_id?: string;
}

/**
 * A shard to update.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduit-shards
 */
export interface RESTPatchConduitShardRequestBodyData {
    /**
     * Shard ID.
     */
    id: string;
    /**
     * The transport details that you want Twitch to use when sending you notifications.
     */
    transport: RESTPatchConduitShardTransportRequestBodyParam;
}

/**
 * The request body for the *Update Conduit Shards* endpoint.
 *
 * @remarks Updates shard(s) for a conduit.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduit-shards
 */
export interface RESTPatchConduitShardsRequestBody {
    /**
     * Conduit ID.
     */
    conduit_id: string;
    /**
     * List of shards to update.
     */
    shards: RESTPatchConduitShardRequestBodyData[];
}

/**
 * An unsuccessful shard update.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduit-shards
 */
export interface APIUnsuccessfulConduitShardUpdateError {
    /**
     * The shard ID that failed to update.
     */
    id: string;
    /**
     * The error that occurred while updating the shard
     */
    message: string;
    /**
     * Error codes used to represent a specific error condition while attempting to update shards.
     */
    code: APIUnsuccessfulConduitShardUpdateErrorCode;
}

/**
 * The error codes of an unsuccessful shard update.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduit-shards
 */
export enum APIUnsuccessfulConduitShardUpdateErrorCode {
    /**
     * A parameter of the shard update is not valid.
     */
    InvalidParameter = "invalid_parameter",
    /**
     * An internal error occurred while updating the shard.
     */
    InternalError = "internal_error",
}

/**
 * List of successful shard updates.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduit-shards
 */
export interface RESTPatchConduitShardsResponseBody extends RESTResponseBody<APIConduitShard> {
    /**
     * List of unsuccessful updates.
     */
    errors?: APIUnsuccessfulConduitShardUpdateError[];
}
