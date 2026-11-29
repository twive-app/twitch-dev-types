import type {EventSubEventPayload, EventSubTransportMethod} from "./common";
import type {EventSubSubscription, EventSubSubscriptionType, EventSubSubscriptionVersion} from "./subscription";

/**
 * The types of messages that the EventSub WebSocket server sends.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference
 */
export enum EventSubWebSocketMessageType {
    /**
     * The first message after your client connects to the server.
     */
    SessionWelcome = "session_welcome",
    /**
     * Indicates that the WebSocket connection is healthy.
     */
    SessionKeepAlive = "session_keepalive",
    /**
     * Sent when an event that you subscribe to occurs.
     */
    Notification = "notification",
    /**
     * Sent if the server must drop the connection.
     */
    SessionReconnect = "session_reconnect",
    /**
     * Sent if the user no longer exists or revoked the authorization that the subscription relied on.
     */
    Revocation = "revocation",
}

/**
 * The statuses of a WebSocket connection.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#welcome-message
 */
export enum EventSubWebSocketSessionStatus {
    /**
     * The connection is established (welcome message).
     */
    Connected = "connected",
    /**
     * The server must drop the connection; reconnect using the *reconnect_url* (reconnect message).
     */
    Reconnecting = "reconnecting",
}

/**
 * Information about a WebSocket connection.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#welcome-message
 */
export interface EventSubWebSocketSession {
    /**
     * An ID that uniquely identifies this WebSocket connection.
     */
    id: string;
    /**
     * The connection’s status.
     */
    status: EventSubWebSocketSessionStatus;
    /**
     * The maximum number of seconds that you should expect silence before receiving a keepalive message.
     */
    keepalive_timeout_seconds: number|null;
    /**
     * The URL to reconnect to. Use this URL as is; do not modify it.
     * The connection automatically includes the subscriptions from the old connection.
     */
    reconnect_url: string|null;
    /**
     * The UTC date and time that the connection was created.
     */
    connected_at: string;
}

/**
 * An object that identifies a WebSocket message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#notification-message
 */
export interface EventSubWebSocketMessageMetadata {
    /**
     * An ID that uniquely identifies the message.
     *
     * @remarks Twitch sends messages at least once, but if Twitch is unsure of whether you received a notification,
     * it’ll resend the message. This means you may receive a notification twice. If Twitch resends the message,
     * the message ID will be the same.
     */
    message_id: string;
    /**
     * The type of message.
     */
    message_type: EventSubWebSocketMessageType;
    /**
     * The UTC date and time that the message was sent.
     */
    message_timestamp: string;
    /**
     * The type of event sent in the message.
     *
     * @remarks Only included in **notification** and **revocation** messages.
     */
    subscription_type?: EventSubSubscriptionType;
    /**
     * The version number of the subscription type's definition.
     *
     * @remarks This is the same value specified in the subscription request.
     * Only included in **notification** and **revocation** messages.
     */
    subscription_version?: EventSubSubscriptionVersion;
}

/**
 * The transport of a subscription that sends notifications over a WebSocket.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#notification-message
 */
export interface EventSubWebSocketSubscriptionTransport {
    /**
     * The transport method.
     */
    method: EventSubTransportMethod.WebSocket;
    /**
     * An ID that uniquely identifies the WebSocket connection.
     */
    session_id: string;
}

/**
 * The subscription in a notification or revocation message of a WebSocket.
 *
 * @remarks Like {@link EventSubSubscription}, with the WebSocket transport of the subscription.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#notification-message
 */
export interface EventSubWebSocketMessageSubscription extends Omit<EventSubSubscription, "transport"> {
    /**
     * The transport details used to send the notifications.
     */
    transport: EventSubWebSocketSubscriptionTransport;
}

/**
 * The payload of a notification message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#notification-message
 */
export interface EventSubWebSocketNotificationMessagePayload {
    /**
     * An object that contains information about your subscription.
     */
    subscription: EventSubWebSocketMessageSubscription;
    /**
     * The event’s data.
     */
    event: EventSubEventPayload;
}

/**
 * The payload of a welcome message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#welcome-message
 */
export interface EventSubWebSocketWelcomeMessagePayload {
    /**
     * An object that contains information about the connection.
     */
    session: EventSubWebSocketSession;
}

/**
 * The payload of a reconnect message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#reconnect-message
 */
export interface EventSubWebSocketReconnectMessagePayload {
    /**
     * An object that contains information about the connection.
     */
    session: EventSubWebSocketSession;
}

/**
 * The payload of a revocation message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#revocation-message
 */
export interface EventSubWebSocketRevocationMessagePayload {
    /**
     * An object that contains information about your subscription.
     */
    subscription: EventSubWebSocketMessageSubscription;
}

/**
 * The payload of a keepalive message, which is an empty object.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference#keepalive-message
 */
export type EventSubWebSocketKeepaliveMessagePayload = Record<string, never>;

/**
 * The payload of a message that the EventSub WebSocket server sends.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference
 */
export type EventSubWebSocketMessagePayload = EventSubWebSocketNotificationMessagePayload
    | EventSubWebSocketWelcomeMessagePayload
    | EventSubWebSocketKeepaliveMessagePayload
    | EventSubWebSocketReconnectMessagePayload
    | EventSubWebSocketRevocationMessagePayload;

/**
 * A message that the EventSub WebSocket server sends your client.
 *
 * @see https://dev.twitch.tv/docs/eventsub/websocket-reference
 */
export interface EventSubWebSocketMessage {
    /**
     * An object that identifies the message.
     */
    metadata: EventSubWebSocketMessageMetadata;
    /**
     * An object that contains the message.
     */
    payload: EventSubWebSocketMessagePayload;
}

/**
 * The WebSocket transport of a subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription
 */
export interface EventSubWebSocketTransport {
    /**
     * The transport method.
     */
    method: EventSubTransportMethod.WebSocket;
    /**
     * An ID that identifies the WebSocket to send notifications to.
     *
     * @remarks When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message.
     */
    session_id: string;
    /**
     * The UTC date and time that the WebSocket connection was established.
     */
    connected_at: string;
    /**
     * The UTC date and time that the WebSocket connection was lost.
     */
    disconnected_at: string|null;
}
