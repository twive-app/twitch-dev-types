import type {EventSubConduitTransport} from "./common";
import type {
    AutomodMessageHoldCondition,
    AutomodMessageUpdateCondition,
    AutomodSettingsUpdateCondition,
    AutomodTermsUpdateCondition,
    ChannelAdBreakBeginCondition,
    ChannelBanCondition,
    ChannelBitsUseCondition,
    ChannelChatClearCondition,
    ChannelChatClearUserMessagesCondition,
    ChannelChatMessageCondition,
    ChannelChatMessageDeleteCondition,
    ChannelChatNotificationCondition,
    ChannelChatSettingsUpdateCondition,
    ChannelChatUserMessageHoldCondition,
    ChannelChatUserMessageUpdateCondition,
    ChannelCheerCondition,
    ChannelCustomPowerUpRedemptionAddCondition,
    ChannelFollowCondition,
    ChannelGoalsCondition,
    ChannelGuestStarGuestUpdateCondition,
    ChannelGuestStarSessionBeginCondition,
    ChannelGuestStarSessionEndCondition,
    ChannelGuestStarSettingsUpdateCondition,
    ChannelModerateCondition,
    ChannelModeratorAddCondition,
    ChannelModeratorRemoveCondition,
    ChannelPointsAutomaticRewardRedemptionAddCondition,
    ChannelPointsCustomRewardAddCondition,
    ChannelPointsCustomRewardRedemptionAddCondition,
    ChannelPointsCustomRewardRedemptionUpdateCondition,
    ChannelPointsCustomRewardRemoveCondition,
    ChannelPointsCustomRewardUpdateCondition,
    ChannelPollBeginCondition,
    ChannelPollEndCondition,
    ChannelPollProgressCondition,
    ChannelPredictionBeginCondition,
    ChannelPredictionEndCondition,
    ChannelPredictionLockCondition,
    ChannelPredictionProgressCondition,
    ChannelRaidCondition,
    ChannelSharedChatSessionBeginCondition,
    ChannelSharedChatSessionEndCondition,
    ChannelSharedChatSessionUpdateCondition,
    ChannelShieldModeBeginCondition,
    ChannelShieldModeEndCondition,
    ChannelShoutoutCreateCondition,
    ChannelShoutoutReceiveCondition,
    ChannelSubscribeCondition,
    ChannelSubscriptionEndCondition,
    ChannelSubscriptionGiftCondition,
    ChannelSubscriptionMessageCondition,
    ChannelSuspiciousUserMessageCondition,
    ChannelSuspiciousUserUpdateCondition,
    ChannelUnbanCondition,
    ChannelUnbanRequestCreateCondition,
    ChannelUnbanRequestResolveCondition,
    ChannelUpdateCondition,
    ChannelVIPAddCondition,
    ChannelVIPRemoveCondition,
    ChannelWarningAcknowledgeCondition,
    ChannelWarningSendCondition,
    CharityCampaignProgressCondition,
    CharityCampaignStartCondition,
    CharityCampaignStopCondition,
    CharityDonationCondition,
    ConduitShardDisabledCondition,
    DropEntitlementGrantCondition,
    ExtensionBitsTransactionCreateCondition,
    HypeTrainBeginCondition,
    HypeTrainEndCondition,
    HypeTrainProgressCondition,
    StreamOfflineCondition,
    StreamOnlineCondition,
    UserAuthorizationGrantCondition,
    UserAuthorizationRevokeCondition,
    UserUpdateCondition,
    WhisperReceivedCondition,
} from "./conditions";
import type {EventSubWebhookSubscriptionTransport} from "./webhook";
import type {EventSubWebSocketTransport} from "./websocket";

/**
 * The EventSub subscription types.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export enum EventSubSubscriptionType {
    /**
     * Notifies a moderator or the broadcaster when a chatter's message is held for review in the broadcaster's chat.
     *
     * @version 1 | 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
     */
    AutomodMessageHold = "automod.message.hold",
    /**
     * The broadcaster or a moderator approved or denied a message that AutoMod held for review.
     *
     * @version 1 | 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-update
     */
    AutomodMessageUpdate = "automod.message.update",
    /**
     * A notification is sent when a broadcaster's automod settings are updated.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-settings-update
     */
    AutomodSettingsUpdate = "automod.settings.update",
    /**
     * A notification is sent when a broadcaster's automod terms are updated.
     *
     * @remarks Changes to private terms are not sent.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-terms-update
     */
    AutomodTermsUpdate = "automod.terms.update",
    /**
     * A notification is sent whenever Bits are used on a channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-bits-use
     */
    ChannelBitsUse = "channel.bits.use",
    /**
     * A broadcaster updates their channel's category, title, content classification labels, or broadcast language.
     *
     * @version 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-update
     */
    ChannelUpdate = "channel.update",
    /**
     * A specified channel receives a follow.
     *
     * @version 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-follow
     */
    ChannelFollow = "channel.follow",
    /**
     * A midroll commercial break has started running.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-ad-break-begin
     */
    ChannelAdBreakBegin = "channel.ad_break.begin",
    /**
     * The broadcaster or a moderator has cleared all messages from the chat room.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-clear
     */
    ChannelChatClear = "channel.chat.clear",
    /**
     * A user was banned or put in a timeout, so all of their messages were cleared from chat.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-clear-user-messages
     */
    ChannelChatClearUserMessages = "channel.chat.clear_user_messages",
    /**
     * Any user sends a message to a specific chat room.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message
     */
    ChannelChatMessage = "channel.chat.message",
    /**
     * The broadcaster or a moderator has removed a specific message.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-message-delete
     */
    ChannelChatMessageDelete = "channel.chat.message_delete",
    /**
     * A notification for when an event that appears in chat has occurred.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
     */
    ChannelChatNotification = "channel.chat.notification",
    /**
     * A notification for when a broadcaster's chat settings are updated.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-settings-update
     */
    ChannelChatSettingsUpdate = "channel.chat_settings.update",
    /**
     * A user is notified if their message is caught by automod.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-hold
     */
    ChannelChatUserMessageHold = "channel.chat.user_message_hold",
    /**
     * A user is notified when a moderator approves or denies their message that AutoMod held for review.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-user-message-update
     */
    ChannelChatUserMessageUpdate = "channel.chat.user_message_update",
    /**
     * A notification when the channel joins a shared chat session, or when a shared chat session it hosts starts.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-begin
     */
    ChannelSharedChatBegin = "channel.shared_chat.begin",
    /**
     * A notification when another channel joins or leaves the active shared chat session the channel is in.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-update
     */
    ChannelSharedChatUpdate = "channel.shared_chat.update",
    /**
     * A notification when a channel stops being active in an active shared chat session, because it left or the session
     * ended.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-shared-chat-end
     */
    ChannelSharedChatEnd = "channel.shared_chat.end",
    /**
     * A notification is sent when a user starts a new subscription to a specified channel, including gift
     * subscriptions.
     *
     * @remarks Automatic renewals of a recurring subscription don't send a notification.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscribe
     */
    ChannelSubscribe = "channel.subscribe",
    /**
     * A notification when a subscription to the specified channel ends.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-end
     */
    ChannelSubscriptionEnd = "channel.subscription.end",
    /**
     * A notification when a viewer gives a gift subscription to one or more users in the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-gift
     */
    ChannelSubscriptionGift = "channel.subscription.gift",
    /**
     * A notification when a resubscription notice is posted in a specific channel's chat.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-subscription-message
     */
    ChannelSubscriptionMessage = "channel.subscription.message",
    /**
     * A user cheers on the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-cheer
     */
    ChannelCheer = "channel.cheer",
    /**
     * A broadcaster raids another broadcaster's channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-raid
     */
    ChannelRaid = "channel.raid",
    /**
     * A viewer is banned from the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-ban
     */
    ChannelBan = "channel.ban",
    /**
     * A viewer is unbanned, or has a timeout removed, in the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban
     */
    ChannelUnban = "channel.unban",
    /**
     * A user creates an unban request.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban-request-create
     */
    ChannelUnbanRequestCreate = "channel.unban_request.create",
    /**
     * An unban request has been resolved.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban-request-resolve
     */
    ChannelUnbanRequestResolve = "channel.unban_request.resolve",
    /**
     * A moderator performs a moderation action in a channel.
     *
     * @version 1 | 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
     */
    ChannelModerate = "channel.moderate",
    /**
     * Moderator privileges were added to a user on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderator-add
     */
    ChannelModeratorAdd = "channel.moderator.add",
    /**
     * Moderator privileges were removed from a user on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderator-remove
     */
    ChannelModeratorRemove = "channel.moderator.remove",
    /**
     * A new Guest Star session began on the broadcaster's channel.
     *
     * @version beta
     * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-session-begin
     */
    ChannelGuestStarSessionBegin = "channel.guest_star_session.begin",
    /**
     * A running Guest Star session has ended.
     *
     * @version beta
     * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-session-end
     */
    ChannelGuestStarSessionEnd = "channel.guest_star_session.end",
    /**
     * A guest or a slot is updated in an active Guest Star session.
     *
     * @version beta
     * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-guest-update
     */
    ChannelGuestStarGuestUpdate = "channel.guest_star_guest.update",
    /**
     * The host preferences for Guest Star have been updated.
     *
     * @version beta
     * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-settings-update
     */
    ChannelGuestStarSettingsUpdate = "channel.guest_star_settings.update",
    /**
     * A viewer has redeemed an automatic channel points reward, or redeemed a built-in Power-up using Bits, on the
     * specified channel.
     *
     * @version 1 | 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
     */
    ChannelPointsAutomaticRewardRedemptionAdd = "channel.channel_points_automatic_reward_redemption.add",
    /**
     * A custom channel points reward has been created for the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-add
     */
    ChannelPointsCustomRewardAdd = "channel.channel_points_custom_reward.add",
    /**
     * A custom channel points reward has been updated for the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-update
     */
    ChannelPointsCustomRewardUpdate = "channel.channel_points_custom_reward.update",
    /**
     * A custom channel points reward has been removed from the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-remove
     */
    ChannelPointsCustomRewardRemove = "channel.channel_points_custom_reward.remove",
    /**
     * A user has redeemed a custom channel points reward on the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-redemption-add
     */
    ChannelPointsCustomRewardRedemptionAdd = "channel.channel_points_custom_reward_redemption.add",
    /**
     * The status of a redemption of a channel points custom reward has changed on the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-custom-reward-redemption-update
     */
    ChannelPointsCustomRewardRedemptionUpdate = "channel.channel_points_custom_reward_redemption.update",
    /**
     * A user has redeemed a Custom Power-up on the specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-custom-power-up-redemption-add
     */
    ChannelCustomPowerUpRedemptionAdd = "channel.custom_power_up_redemption.add",
    /**
     * A poll started on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-begin
     */
    ChannelPollBegin = "channel.poll.begin",
    /**
     * Users respond to a poll on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-progress
     */
    ChannelPollProgress = "channel.poll.progress",
    /**
     * A poll ended on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/poll#channel-poll-end
     */
    ChannelPollEnd = "channel.poll.end",
    /**
     * A Prediction started on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-begin
     */
    ChannelPredictionBegin = "channel.prediction.begin",
    /**
     * Users participated in a Prediction on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-progress
     */
    ChannelPredictionProgress = "channel.prediction.progress",
    /**
     * A Prediction was locked on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-lock
     */
    ChannelPredictionLock = "channel.prediction.lock",
    /**
     * A Prediction ended on a specified channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/prediction#channel-prediction-end
     */
    ChannelPredictionEnd = "channel.prediction.end",
    /**
     * A chat message has been sent by a suspicious user.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-message
     */
    ChannelSuspiciousUserMessage = "channel.suspicious_user.message",
    /**
     * The broadcaster or a moderator changed a user's suspicious user status.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-suspicious-user-update
     */
    ChannelSuspiciousUserUpdate = "channel.suspicious_user.update",
    /**
     * A VIP is added to the channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-vip-add
     */
    ChannelVIPAdd = "channel.vip.add",
    /**
     * A VIP is removed from the channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-vip-remove
     */
    ChannelVIPRemove = "channel.vip.remove",
    /**
     * A user acknowledges a warning they received in the broadcaster's chat.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-warning-acknowledge
     */
    ChannelWarningAcknowledge = "channel.warning.acknowledge",
    /**
     * A user is sent a warning.
     *
     * @remarks Broadcasters and moderators can see the warning's details.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-warning-send
     */
    ChannelWarningSend = "channel.warning.send",
    /**
     * Sends an event notification when a user donates to the broadcaster's charity campaign.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-donate
     */
    ChannelCharityCampaignDonate = "channel.charity_campaign.donate",
    /**
     * Sends an event notification when the broadcaster starts or resumes a charity campaign.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-start
     */
    ChannelCharityCampaignStart = "channel.charity_campaign.start",
    /**
     * Sends an event notification when progress is made towards the campaign's goal or when the broadcaster changes the
     * fundraising goal.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-progress
     */
    ChannelCharityCampaignProgress = "channel.charity_campaign.progress",
    /**
     * Sends an event notification when a broadcaster's charity campaign stops.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/charity#channel-charity-campaign-stop
     */
    ChannelCharityCampaignStop = "channel.charity_campaign.stop",
    /**
     * Sends a notification when a conduit shard that was enabled changes to any other status.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/conduit#conduit-shard-disabled
     */
    ConduitShardDisabled = "conduit.shard.disabled",
    /**
     * An entitlement for a Drop is granted to a user.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/drop#drop-entitlement-grant
     */
    DropEntitlementGrant = "drop.entitlement.grant",
    /**
     * A Bits transaction occurred for a specified Twitch Extension.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/extension#extension-bits-transaction-create
     */
    ExtensionBitsTransactionCreate = "extension.bits_transaction.create",
    /**
     * Get notified when a goal begins on a broadcaster's channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-begin
     */
    ChannelGoalBegin = "channel.goal.begin",
    /**
     * Get notified when a broadcaster's goal is updated, for example when progress (either positive or negative) is
     * made towards it.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-progress
     */
    ChannelGoalProgress = "channel.goal.progress",
    /**
     * Get notified when a goal ends on a broadcaster's channel.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/goal#channel-goal-end
     */
    ChannelGoalEnd = "channel.goal.end",
    /**
     * A Hype Train begins on the specified channel.
     *
     * @version 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-begin
     */
    HypeTrainBegin = "channel.hype_train.begin",
    /**
     * A Hype Train makes progress on the specified channel.
     *
     * @version 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-progress
     */
    HypeTrainProgress = "channel.hype_train.progress",
    /**
     * A Hype Train ends on the specified channel.
     *
     * @version 2
     * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-end
     */
    HypeTrainEnd = "channel.hype_train.end",
    /**
     * Sends a notification when the broadcaster or one of the broadcaster's moderators activates Shield Mode.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-shield-mode-begin
     */
    ChannelShieldModeBegin = "channel.shield_mode.begin",
    /**
     * Sends a notification when the broadcaster or one of the broadcaster's moderators deactivates Shield Mode.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-shield-mode-end
     */
    ChannelShieldModeEnd = "channel.shield_mode.end",
    /**
     * Sends a notification when the specified broadcaster sends a Shoutout.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-shoutout-create
     */
    ChannelShoutoutCreate = "channel.shoutout.create",
    /**
     * Sends a notification when the specified broadcaster receives a Shoutout.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-shoutout-receive
     */
    ChannelShoutoutReceive = "channel.shoutout.receive",
    /**
     * The specified broadcaster starts a stream.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/stream#stream-online
     */
    StreamOnline = "stream.online",
    /**
     * The specified broadcaster stops a stream.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/stream#stream-offline
     */
    StreamOffline = "stream.offline",
    /**
     * A user's authorization has been granted to your client id.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-authorization-grant
     */
    UserAuthorizationGrant = "user.authorization.grant",
    /**
     * A user's authorization has been revoked for your client id.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-authorization-revoke
     */
    UserAuthorizationRevoke = "user.authorization.revoke",
    /**
     * A user's display name, email address, or description has changed.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-update
     */
    UserUpdate = "user.update",
    /**
     * A user receives a whisper.
     *
     * @version 1
     * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-whisper-message
     */
    WhisperMessage = "user.whisper.message",
}

/**
 * The statuses of an EventSub subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#get-eventsub-subscriptions
 */
export enum EventSubSubscriptionStatus {
    /**
     * The subscription is enabled.
     */
    Enabled = "enabled",
    /**
     * The subscription is pending verification of the specified callback URL.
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
     * The authorization was revoked for one or more users specified in the **Condition** object.
     */
    AuthorizationRevoked = "authorization_revoked",
    /**
     * The moderator that authorized the subscription is no longer one of the broadcaster's moderators.
     */
    ModeratorRemoved = "moderator_removed",
    /**
     * The Guest Star moderator that authorized the subscription is no longer one of the broadcaster's Guest Star
     * moderators.
     */
    GuestStarModeratorRemoved = "guest_star_moderator_removed",
    /**
     * One of the users specified in the **Condition** object was removed.
     */
    UserRemoved = "user_removed",
    /**
     * The user specified in the **Condition** object was banned from the broadcaster's chat.
     */
    ChatUserBanned = "chat_user_banned",
    /**
     * The subscription to subscription type and version is no longer supported.
     */
    VersionRemoved = "version_removed",
    /**
     * The subscription to the beta subscription type was removed due to maintenance.
     */
    BetaMaintenance = "beta_maintenance",
    /**
     * The client closed the connection.
     */
    WebSocketDisconnected = "websocket_disconnected",
    /**
     * The client failed to respond to a ping message.
     */
    WebSocketFailedPingPong = "websocket_failed_ping_pong",
    /**
     * The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).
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
    /**
     * The conduit associated with the subscription was deleted.
     */
    ConduitDeleted = "conduit_deleted",
}

/**
 * The condition of an EventSub subscription.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export type EventSubSubscriptionCondition = AutomodMessageHoldCondition
    | AutomodMessageUpdateCondition
    | AutomodSettingsUpdateCondition
    | AutomodTermsUpdateCondition
    | ChannelAdBreakBeginCondition
    | ChannelBanCondition
    | ChannelBitsUseCondition
    | ChannelChatClearCondition
    | ChannelChatClearUserMessagesCondition
    | ChannelChatMessageCondition
    | ChannelChatMessageDeleteCondition
    | ChannelChatNotificationCondition
    | ChannelChatSettingsUpdateCondition
    | ChannelChatUserMessageHoldCondition
    | ChannelChatUserMessageUpdateCondition
    | ChannelCheerCondition
    | ChannelCustomPowerUpRedemptionAddCondition
    | ChannelFollowCondition
    | ChannelGoalsCondition
    | ChannelGuestStarGuestUpdateCondition
    | ChannelGuestStarSessionBeginCondition
    | ChannelGuestStarSessionEndCondition
    | ChannelGuestStarSettingsUpdateCondition
    | ChannelModerateCondition
    | ChannelModeratorAddCondition
    | ChannelModeratorRemoveCondition
    | ChannelPointsAutomaticRewardRedemptionAddCondition
    | ChannelPointsCustomRewardAddCondition
    | ChannelPointsCustomRewardRedemptionAddCondition
    | ChannelPointsCustomRewardRedemptionUpdateCondition
    | ChannelPointsCustomRewardRemoveCondition
    | ChannelPointsCustomRewardUpdateCondition
    | ChannelPollBeginCondition
    | ChannelPollEndCondition
    | ChannelPollProgressCondition
    | ChannelPredictionBeginCondition
    | ChannelPredictionEndCondition
    | ChannelPredictionLockCondition
    | ChannelPredictionProgressCondition
    | ChannelRaidCondition
    | ChannelSharedChatSessionBeginCondition
    | ChannelSharedChatSessionEndCondition
    | ChannelSharedChatSessionUpdateCondition
    | ChannelShieldModeBeginCondition
    | ChannelShieldModeEndCondition
    | ChannelShoutoutCreateCondition
    | ChannelShoutoutReceiveCondition
    | ChannelSubscribeCondition
    | ChannelSubscriptionEndCondition
    | ChannelSubscriptionGiftCondition
    | ChannelSubscriptionMessageCondition
    | ChannelSuspiciousUserMessageCondition
    | ChannelSuspiciousUserUpdateCondition
    | ChannelUnbanCondition
    | ChannelUnbanRequestCreateCondition
    | ChannelUnbanRequestResolveCondition
    | ChannelUpdateCondition
    | ChannelVIPAddCondition
    | ChannelVIPRemoveCondition
    | ChannelWarningAcknowledgeCondition
    | ChannelWarningSendCondition
    | CharityCampaignProgressCondition
    | CharityCampaignStartCondition
    | CharityCampaignStopCondition
    | CharityDonationCondition
    | ConduitShardDisabledCondition
    | DropEntitlementGrantCondition
    | ExtensionBitsTransactionCreateCondition
    | HypeTrainBeginCondition
    | HypeTrainEndCondition
    | HypeTrainProgressCondition
    | StreamOfflineCondition
    | StreamOnlineCondition
    | UserAuthorizationGrantCondition
    | UserAuthorizationRevokeCondition
    | UserUpdateCondition
    | WhisperReceivedCondition;

/**
 * An EventSub subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#get-eventsub-subscriptions
 */
export interface EventSubSubscription {
    /**
     * The subscription’s ID.
     */
    id: string;
    /**
     * The subscription type.
     */
    type: EventSubSubscriptionType;
    /**
     * The version of the subscription.
     */
    version: EventSubSubscriptionVersion;
    /**
     * The status of the subscription.
     */
    status: EventSubSubscriptionStatus;
    /**
     * How much the subscription counts against your limit.
     */
    cost: number;
    /**
     * Subscription-specific parameters.
     */
    condition: EventSubSubscriptionCondition;
    /**
     * The transport method used.
     */
    transport: EventSubSubscriptionTransport;
    /**
     * The time the notification was created.
     */
    created_at: string;
    /**
     * Whether notifications are batched, so that a single notification can contain multiple events.
     *
     * @remarks Always **true** for subscription types whose notifications are batched, such as **drop.entitlement.grant**.
     */
    is_batching_enabled?: boolean;
}

/**
 * The versions of the subscription types.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference
 */
export type EventSubSubscriptionVersion = "1"|"2"|"beta";

/**
 * The transport of an EventSub subscription.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription
 */
export type EventSubSubscriptionTransport = EventSubWebSocketTransport|EventSubWebhookSubscriptionTransport|EventSubConduitTransport;
