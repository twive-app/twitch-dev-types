import type {
    AutomodMessageHoldEvent,
    AutomodMessageHoldEventV2,
    AutomodMessageUpdateEvent,
    AutomodMessageUpdateEventV2,
    AutomodSettingsUpdateEvent,
    AutomodTermsUpdateEvent,
    ChannelAdBreakBeginEvent,
    ChannelBitsUseEvent,
    ChannelCheerEvent,
    ChannelCustomPowerUpRedemptionAddEvent,
    ChannelFollowEvent,
    ChannelRaidEvent,
    ChannelShoutoutCreateEvent,
    ChannelShoutoutReceiveEvent,
    ChannelSubscribeEvent,
    ChannelSubscriptionEndEvent,
    ChannelSubscriptionGiftEvent,
    ChannelSubscriptionMessageEvent,
    ChannelUpdateEvent,
    ChannelVIPAddEvent,
    ChannelVIPRemoveEvent,
    ChannelBanEvent,
    ChannelModerateEvent,
    ChannelModerateEventV2,
    ChannelModeratorAddEvent,
    ChannelModeratorRemoveEvent,
    ChannelShieldModeBeginEvent,
    ChannelShieldModeEndEvent,
    ChannelSuspiciousUserMessageEvent,
    ChannelSuspiciousUserUpdateEvent,
    ChannelUnbanEvent,
    ChannelUnbanRequestCreateEvent,
    ChannelUnbanRequestResolveEvent,
    ChannelWarningAcknowledgeEvent,
    ChannelWarningSendEvent,
    ChannelPointsAutomaticRewardRedemptionAddEvent,
    ChannelPointsAutomaticRewardRedemptionAddEventV2,
    ChannelPointsCustomRewardAddEvent,
    ChannelPointsCustomRewardRedemptionAddEvent,
    ChannelPointsCustomRewardRedemptionUpdateEvent,
    ChannelPointsCustomRewardRemoveEvent,
    ChannelPointsCustomRewardUpdateEvent,
    CharityCampaignProgressEvent,
    CharityCampaignStartEvent,
    CharityCampaignStopEvent,
    CharityDonationEvent,
    ChannelChatClearEvent,
    ChannelChatClearUserMessagesEvent,
    ChannelChatMessageEvent,
    ChannelChatMessageDeleteEvent,
    ChannelChatNotificationEvent,
    ChannelChatSettingsUpdateEvent,
    ChannelChatUserMessageHoldEvent,
    ChannelChatUserMessageUpdateEvent,
    ChannelSharedChatSessionBeginEvent,
    ChannelSharedChatSessionEndEvent,
    ChannelSharedChatSessionUpdateEvent,
    ConduitShardDisabledEvent,
    DropEntitlementGrantEvent,
    ExtensionBitsTransactionCreateEvent,
    ChannelGoalBeginEvent,
    ChannelGoalEndEvent,
    ChannelGoalProgressEvent,
    ChannelGuestStarGuestUpdateEvent,
    ChannelGuestStarSessionBeginEvent,
    ChannelGuestStarSessionEndEvent,
    ChannelGuestStarSettingsUpdateEvent,
    HypeTrainBeginEvent,
    HypeTrainEndEvent,
    HypeTrainProgressEvent,
    ChannelPollBeginEvent,
    ChannelPollEndEvent,
    ChannelPollProgressEvent,
    ChannelPredictionBeginEvent,
    ChannelPredictionEndEvent,
    ChannelPredictionLockEvent,
    ChannelPredictionProgressEvent,
    StreamOfflineEvent,
    StreamOnlineEvent,
    UserAuthorizationGrantEvent,
    UserAuthorizationRevokeEvent,
    UserUpdateEvent,
    WhisperReceivedEvent,
} from "./events";

/**
 * The event data of a notification.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export type EventSubEventPayload = AutomodMessageHoldEvent
    | AutomodMessageHoldEventV2
    | AutomodMessageUpdateEvent
    | AutomodMessageUpdateEventV2
    | AutomodSettingsUpdateEvent
    | AutomodTermsUpdateEvent
    | ChannelAdBreakBeginEvent
    | ChannelBanEvent
    | ChannelBitsUseEvent
    | ChannelChatClearEvent
    | ChannelChatClearUserMessagesEvent
    | ChannelChatMessageEvent
    | ChannelChatMessageDeleteEvent
    | ChannelChatNotificationEvent
    | ChannelChatSettingsUpdateEvent
    | ChannelChatUserMessageHoldEvent
    | ChannelChatUserMessageUpdateEvent
    | ChannelCheerEvent
    | ChannelFollowEvent
    | ChannelGoalBeginEvent
    | ChannelGoalEndEvent
    | ChannelGoalProgressEvent
    | ChannelGuestStarGuestUpdateEvent
    | ChannelGuestStarSessionBeginEvent
    | ChannelGuestStarSessionEndEvent
    | ChannelGuestStarSettingsUpdateEvent
    | ChannelModerateEvent
    | ChannelModerateEventV2
    | ChannelModeratorAddEvent
    | ChannelModeratorRemoveEvent
    | ChannelPointsAutomaticRewardRedemptionAddEvent
    | ChannelPointsAutomaticRewardRedemptionAddEventV2
    | ChannelPointsCustomRewardAddEvent
    | ChannelPointsCustomRewardRedemptionAddEvent
    | ChannelPointsCustomRewardRedemptionUpdateEvent
    | ChannelPointsCustomRewardRemoveEvent
    | ChannelPointsCustomRewardUpdateEvent
    | ChannelCustomPowerUpRedemptionAddEvent
    | ChannelPollBeginEvent
    | ChannelPollEndEvent
    | ChannelPollProgressEvent
    | ChannelPredictionBeginEvent
    | ChannelPredictionEndEvent
    | ChannelPredictionLockEvent
    | ChannelPredictionProgressEvent
    | ChannelRaidEvent
    | ChannelSharedChatSessionBeginEvent
    | ChannelSharedChatSessionEndEvent
    | ChannelSharedChatSessionUpdateEvent
    | ChannelShieldModeBeginEvent
    | ChannelShieldModeEndEvent
    | ChannelShoutoutCreateEvent
    | ChannelShoutoutReceiveEvent
    | ChannelSubscribeEvent
    | ChannelSubscriptionEndEvent
    | ChannelSubscriptionGiftEvent
    | ChannelSubscriptionMessageEvent
    | ChannelSuspiciousUserMessageEvent
    | ChannelSuspiciousUserUpdateEvent
    | ChannelUnbanEvent
    | ChannelUnbanRequestCreateEvent
    | ChannelUnbanRequestResolveEvent
    | ChannelUpdateEvent
    | ChannelVIPAddEvent
    | ChannelVIPRemoveEvent
    | ChannelWarningAcknowledgeEvent
    | ChannelWarningSendEvent
    | CharityCampaignProgressEvent
    | CharityCampaignStartEvent
    | CharityCampaignStopEvent
    | CharityDonationEvent
    | ConduitShardDisabledEvent
    | DropEntitlementGrantEvent
    | ExtensionBitsTransactionCreateEvent
    | HypeTrainBeginEvent
    | HypeTrainEndEvent
    | HypeTrainProgressEvent
    | StreamOfflineEvent
    | StreamOnlineEvent
    | UserAuthorizationGrantEvent
    | UserAuthorizationRevokeEvent
    | UserUpdateEvent
    | WhisperReceivedEvent;

/**
 * The transport methods that EventSub uses to send notifications.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription
 */
export enum EventSubTransportMethod {
    /**
     * Notifications are sent to a webhook callback.
     */
    Webhook = "webhook",
    /**
     * Notifications are sent over a WebSocket connection.
     */
    WebSocket = "websocket",
    /**
     * Notifications are sent to a conduit.
     */
    Conduit = "conduit",
}

/**
 * The conduit transport of a subscription.
 *
 * @see https://dev.twitch.tv/docs/eventsub/handling-conduit-events
 */
export interface EventSubConduitTransport {
    /**
     * The transport method.
     */
    method: EventSubTransportMethod.Conduit;
    /**
     * The ID of the conduit.
     */
    conduit_id: string;
}
