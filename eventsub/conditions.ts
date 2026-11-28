/**
 * The condition field for subscription types that are scoped to a broadcaster.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export interface BroadcasterCondition {
    /**
     * User ID of the broadcaster channel.
     */
    broadcaster_user_id: string;
}

/**
 * The condition fields for subscription types that are scoped to a moderator.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export interface ModeratorCondition {
    /**
     * The ID of the broadcaster or one of the broadcaster's moderators.
     *
     * @remarks To subscribe as the broadcaster, set it to the same ID as *broadcaster_user_id*.
     */
    moderator_user_id: string;
}

/**
 * The condition field for subscription types that are scoped to a user.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export interface UserCondition {
    /**
     * The ID of the user to get notified about.
     *
     * @remarks For the chat subscription types, the ID of the user to read chat as.
     */
    user_id: string;
}

/**
 * The condition of the *AutoMod Message Hold* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
 */
export interface AutomodMessageHoldCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *AutoMod Message Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-update
 */
export interface AutomodMessageUpdateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *AutoMod Settings Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-settings-update
 */
export interface AutomodSettingsUpdateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *AutoMod Terms Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-terms-update
 */
export interface AutomodTermsUpdateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Bits Use* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
 */
export interface ChannelBitsUseCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-update
 */
export interface ChannelUpdateCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Follow* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-follow
 */
export interface ChannelFollowCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Ad Break Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-ad-break-begin
 */
export interface ChannelAdBreakBeginCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Chat Clear* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-clear
 */
export interface ChannelChatClearCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Chat Clear User Messages* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-clear-user-messages
 */
export interface ChannelChatClearUserMessagesCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Chat Message* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
 */
export interface ChannelChatMessageCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Chat Message Delete* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message-delete
 */
export interface ChannelChatMessageDeleteCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Chat Notification* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Chat Settings Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-settings-update
 */
export interface ChannelChatSettingsUpdateCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Chat User Message Hold* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-hold
 */
export interface ChannelChatUserMessageHoldCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Chat User Message Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-update
 */
export interface ChannelChatUserMessageUpdateCondition extends BroadcasterCondition, UserCondition {}

/**
 * The condition of the *Channel Shared Chat Session Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-begin
 */
export interface ChannelSharedChatSessionBeginCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Shared Chat Session Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-update
 */
export interface ChannelSharedChatSessionUpdateCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Shared Chat Session End* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-end
 */
export interface ChannelSharedChatSessionEndCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Subscribe* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscribe
 */
export interface ChannelSubscribeCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Subscription End* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-end
 */
export interface ChannelSubscriptionEndCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Subscription Gift* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-gift
 */
export interface ChannelSubscriptionGiftCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Subscription Message* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-message
 */
export interface ChannelSubscriptionMessageCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Cheer* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-cheer
 */
export interface ChannelCheerCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Raid* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-raid
 */
export interface ChannelRaidCondition {
    /**
     * The ID of the broadcaster whose outgoing raids you want to get notifications for.
     *
     * @remarks Use this parameter if you want to know when a specific broadcaster raids another broadcaster.
     * The channel raid condition must include either *from_broadcaster_user_id* or *to_broadcaster_user_id*.
     */
    from_broadcaster_user_id?: string;
    /**
     * The broadcaster user ID that received the channel raid you want to get notifications for.
     *
     * @remarks Use this parameter if you want to know when a specific broadcaster is raided by another broadcaster.
     * The channel raid condition must include either *from_broadcaster_user_id* or *to_broadcaster_user_id*.
     */
    to_broadcaster_user_id?: string;
}

/**
 * The condition of the *Channel Ban* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-ban
 */
export interface ChannelBanCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Unban* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban
 */
export interface ChannelUnbanCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Unban Request Create* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban-request-create
 */
export interface ChannelUnbanRequestCreateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Unban Request Resolve* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban-request-resolve
 */
export interface ChannelUnbanRequestResolveCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Moderate* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Moderator Add* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderator-add
 */
export interface ChannelModeratorAddCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Moderator Remove* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderator-remove
 */
export interface ChannelModeratorRemoveCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Guest Star Session Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-session-begin
 */
export interface ChannelGuestStarSessionBeginCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Guest Star Session End* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-session-end
 */
export interface ChannelGuestStarSessionEndCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Guest Star Guest Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-guest-update
 */
export interface ChannelGuestStarGuestUpdateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Guest Star Settings Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-settings-update
 */
export interface ChannelGuestStarSettingsUpdateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Points Automatic Reward Redemption Add* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
 */
export interface ChannelPointsAutomaticRewardRedemptionAddCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Points Custom Reward Add* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-add
 */
export interface ChannelPointsCustomRewardAddCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Points Custom Reward Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-update
 */
export interface ChannelPointsCustomRewardUpdateCondition extends BroadcasterCondition {
    /**
     * Specify a reward id to only receive notifications for a specific reward.
     */
    reward_id?: string;
}

/**
 * The condition of the *Channel Points Custom Reward Remove* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-remove
 */
export interface ChannelPointsCustomRewardRemoveCondition extends BroadcasterCondition {
    /**
     * Specify a reward id to only receive notifications for a specific reward.
     */
    reward_id?: string;
}

/**
 * The condition of the *Channel Points Custom Reward Redemption Add* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-redemption-add
 */
export interface ChannelPointsCustomRewardRedemptionAddCondition extends BroadcasterCondition {
    /**
     * Specify a reward id to only receive notifications for a specific reward.
     */
    reward_id?: string;
}

/**
 * The condition of the *Channel Points Custom Reward Redemption Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-redemption-update
 */
export interface ChannelPointsCustomRewardRedemptionUpdateCondition extends BroadcasterCondition {
    /**
     * Specify a reward id to only receive notifications for a specific reward.
     */
    reward_id?: string;
}

/**
 * The condition of the *Channel Custom Power-ups Redemption Add* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-custom-power-up-redemption-add
 */
export interface ChannelCustomPowerUpRedemptionAddCondition extends BroadcasterCondition {
    /**
     * Specify a reward id to only receive notifications for a specific Custom Power-up.
     */
    reward_id?: string;
}

/**
 * The condition of the *Channel Poll Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-begin
 */
export interface ChannelPollBeginCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Poll Progress* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-progress
 */
export interface ChannelPollProgressCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Poll End* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-end
 */
export interface ChannelPollEndCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Prediction Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-begin
 */
export interface ChannelPredictionBeginCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Prediction Progress* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-progress
 */
export interface ChannelPredictionProgressCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Prediction Lock* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-lock
 */
export interface ChannelPredictionLockCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Prediction End* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-end
 */
export interface ChannelPredictionEndCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Suspicious User Message* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
 */
export interface ChannelSuspiciousUserMessageCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Suspicious User Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-update
 */
export interface ChannelSuspiciousUserUpdateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel VIP Add* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-vip-add
 */
export interface ChannelVIPAddCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel VIP Remove* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-vip-remove
 */
export interface ChannelVIPRemoveCondition extends BroadcasterCondition {}

/**
 * The condition of the *Channel Warning Acknowledgement* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-warning-acknowledge
 */
export interface ChannelWarningAcknowledgeCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Channel Warning Send* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-warning-send
 */
export interface ChannelWarningSendCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Charity Donation* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-donate
 */
export interface CharityDonationCondition extends BroadcasterCondition {}

/**
 * The condition of the *Charity Campaign Start* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-start
 */
export interface CharityCampaignStartCondition extends BroadcasterCondition {}

/**
 * The condition of the *Charity Campaign Progress* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-progress
 */
export interface CharityCampaignProgressCondition extends BroadcasterCondition {}

/**
 * The condition of the *Charity Campaign Stop* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-stop
 */
export interface CharityCampaignStopCondition extends BroadcasterCondition {}

/**
 * The condition of the *Conduit Shard Disabled* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/conduit#conduit-shard-disabled
 */
export interface ConduitShardDisabledCondition {
    /**
     * Your application's client id.
     *
     * @remarks The provided client_id must match the client ID in the application access token.
     */
    client_id: string;
    /**
     * The ID of one of your conduits to receive events for.
     *
     * @remarks If it isn't one of your conduits, the subscription never receives notifications.
     * If omitted, events for all of this client's conduits are sent.
     */
    conduit_id?: string;
}

/**
 * The condition of the *Drop Entitlement Grant* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/drop#drop-entitlement-grant
 */
export interface DropEntitlementGrantCondition {
    /**
     * The ID of the organization that owns the game.
     *
     * @remarks Your application must belong to this organization.
     */
    organization_id: string;
    /**
     * The category (or game) ID of the game for which entitlement notifications will be received.
     */
    category_id?: string;
    /**
     * The campaign ID for a specific campaign for which entitlement notifications will be received.
     */
    campaign_id?: string;
}

/**
 * The condition of the *Extension Bits Transaction Create* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/extension#extension-bits-transaction-create
 */
export interface ExtensionBitsTransactionCreateCondition {
    /**
     * The client ID of the extension.
     */
    extension_client_id: string;
}

/**
 * The condition of the *Goal Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-begin
 */
export interface ChannelGoalsCondition extends BroadcasterCondition {}

/**
 * The condition of the *Hype Train Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-begin
 */
export interface HypeTrainBeginCondition extends BroadcasterCondition {}

/**
 * The condition of the *Hype Train Progress* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-progress
 */
export interface HypeTrainProgressCondition extends BroadcasterCondition {}

/**
 * The condition of the *Hype Train End* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-end
 */
export interface HypeTrainEndCondition extends BroadcasterCondition {}

/**
 * The condition of the *Shield Mode Begin* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-shield-mode-begin
 */
export interface ChannelShieldModeBeginCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Shield Mode End* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-shield-mode-end
 */
export interface ChannelShieldModeEndCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Shoutout Create* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-shoutout-create
 */
export interface ChannelShoutoutCreateCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Shoutout Received* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-shoutout-receive
 */
export interface ChannelShoutoutReceiveCondition extends BroadcasterCondition, ModeratorCondition {}

/**
 * The condition of the *Stream Online* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/stream#stream-online
 */
export interface StreamOnlineCondition extends BroadcasterCondition {}

/**
 * The condition of the *Stream Offline* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/stream#stream-offline
 */
export interface StreamOfflineCondition extends BroadcasterCondition {}

/**
 * The condition of the *User Authorization Grant* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-authorization-grant
 */
export interface UserAuthorizationGrantCondition {
    /**
     * Your application's client id.
     *
     * @remarks The provided *client_id* must match the client id in the application access token.
     */
    client_id: string;
}

/**
 * The condition of the *User Authorization Revoke* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-authorization-revoke
 */
export interface UserAuthorizationRevokeCondition {
    /**
     * Your application's client id.
     *
     * @remarks The provided *client_id* must match the client id in the application access token.
     */
    client_id: string;
}

/**
 * The condition of the *User Update* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-update
 */
export interface UserUpdateCondition extends UserCondition {}

/**
 * The condition of the *Whisper Received* subscription type.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-whisper-message
 */
export interface WhisperReceivedCondition extends UserCondition {}
