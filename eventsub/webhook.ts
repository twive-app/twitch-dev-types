import type {EventSubEventPayload, EventSubTransportMethod} from "./common";
import type {EventSubSubscription} from "./subscription";

/**
 * The types of messages that Twitch sends to your webhook callback, set in the *Twitch-Eventsub-Message-Type* header.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events#list-of-request-headers
 */
export enum EventSubWebhookMessageType {
    /**
     * Contains the event’s data.
     */
    Notification = "notification",
    /**
     * Contains the challenge used to prove that you own the event handler.
     *
     * @remarks This is the first event you’ll receive after subscribing to an event.
     */
    WebhookCallbackVerification = "webhook_callback_verification",
    /**
     * Contains the reason why Twitch revoked your subscription.
     */
    Revocation = "revocation",
}

/**
 * The headers that Twitch sends in the request to your webhook callback.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events#list-of-request-headers
 */
export enum EventSubWebhookRequestHeader {
    /**
     * An ID that uniquely identifies this message.
     *
     * @remarks This is an opaque ID, and is not required to be in any particular format.
     */
    TwitchEventSubMessageId = "twitch-eventsub-message-id",
    /**
     * Twitch sends you a notification at least once. If Twitch is unsure of whether you received a notification,
     * it’ll resend the event, which means you may receive a notification twice.
     */
    TwitchEventSubMessageRetry = "twitch-eventsub-message-retry",
    /**
     * The type of notification.
     */
    TwitchEventSubMessageType = "twitch-eventsub-message-type",
    /**
     * The HMAC signature that you use to verify that Twitch sent the message.
     */
    TwitchEventSubMessageSignature = "twitch-eventsub-message-signature",
    /**
     * The UTC date and time (in RFC3339 format) that Twitch sent the notification.
     */
    TwitchEventSubMessageTimestamp = "twitch-eventsub-message-timestamp",
    /**
     * The subscription type you subscribed to.
     */
    TwitchEventSubSubscriptionType = "twitch-eventsub-subscription-type",
    /**
     * Whether the notifications of the subscription are batched.
     */
    TwitchEventSubSubscriptionIsBatchingEnabled = "twitch-eventsub-subscription-is-batching-enabled",
    /**
     * The version number that identifies the definition of the subscription request.
     *
     * @remarks This version matches the version number that you specified in your subscription request.
     */
    TwitchEventSubSubscriptionVersion = "twitch-eventsub-subscription-version",
}

/**
 * The transport of a subscription that sends notifications to a webhook callback.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event
 */
export interface EventSubWebhookSubscriptionTransport {
    /**
     * The transport method.
     */
    method: EventSubTransportMethod.Webhook;
    /**
     * The callback URL where the notifications are sent.
     */
    callback: string;
}

/**
 * The subscription in a request that Twitch sends to your webhook callback.
 *
 * @remarks Like {@link EventSubSubscription}, with the webhook transport of the subscription.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event
 */
export interface EventSubWebhookMessageSubscription extends Omit<EventSubSubscription, "transport"> {
    /**
     * The transport details used to send the notifications.
     */
    transport: EventSubWebhookSubscriptionTransport;
}

/**
 * The request body of a notification message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event
 */
export interface EventSubWebhookNotificationRequestBody {
    /**
     * An object that contains information about your subscription.
     */
    subscription: EventSubWebhookMessageSubscription;
    /**
     * The event’s data.
     */
    event: EventSubEventPayload;
}

/**
 * The request body of a batched notification message.
 *
 * @remarks Subscription types whose notifications are batched, such as **drop.entitlement.grant**, send the events in
 * the `events` array instead of the `event` field.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/drop#drop-entitlement-grant
 */
export interface EventSubWebhookBatchedNotificationRequestBody {
    /**
     * Metadata about the subscription.
     */
    subscription: EventSubWebhookMessageSubscription;
    /**
     * The events of this notification.
     *
     * @remarks Notifications are batched, so a notification carries one or more events.
     */
    events: EventSubEventPayload[];
}

/**
 * The request body of a challenge request that verifies that you own the webhook callback.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events#responding-to-a-challenge-request
 */
export interface EventSubWebhookVerificationChallengeRequestBody {
    /**
     * The verification challenge to make sure that you own the event handler specified in the request.
     */
    challenge: string;
    /**
     * An object that contains information about your subscription.
     */
    subscription: EventSubWebhookMessageSubscription;
}

/**
 * The request body of a revocation message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events#revoking-your-subscription
 */
export interface EventSubWebhookRevokeSubscriptionRequestBody {
    /**
     * An object that contains information about your subscription.
     */
    subscription: EventSubWebhookMessageSubscription;
}

/**
 * The request body that Twitch sends to your webhook callback.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-webhook-events
 */
export type EventSubWebhookRequestBody =
    | EventSubWebhookNotificationRequestBody
    | EventSubWebhookBatchedNotificationRequestBody
    | EventSubWebhookVerificationChallengeRequestBody
    | EventSubWebhookRevokeSubscriptionRequestBody;

/**
 * The webhook transport of a subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription
 */
export interface EventSubWebhookTransport {
    /**
     * The transport method.
     */
    method: EventSubTransportMethod.Webhook;
    /**
     * The callback URL where the notifications are sent.
     *
     * @remarks The URL must use the HTTPS protocol and port 443.
     */
    callback: string;
    /**
     * The secret used to verify the signature.
     *
     * @remarks The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of
     * 100 characters long.
     */
    secret: string;
}
