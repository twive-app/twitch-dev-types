import type {ChannelSubscriptionTier} from "../channel";
import type {CharityAmountData} from "../charity";
import type {EventBroadcaster, EventUser} from "../common";
import type {ChannelChatBadge, ChannelChatMessageFragmentEmote} from "./common";

/**
 * The type of notice.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export enum ChannelChatNotificationNoticeType {
    /**
     * A user subscribed.
     */
    Sub = "sub",
    /**
     * A user resubscribed.
     */
    Resub = "resub",
    /**
     * A user gifted a subscription to another user.
     */
    SubGift = "sub_gift",
    /**
     * A user gifted subscriptions to the community.
     */
    CommunitySubGift = "community_sub_gift",
    /**
     * A user continued a gift subscription as a paid subscription.
     */
    GiftPaidUpgrade = "gift_paid_upgrade",
    /**
     * A user converted a Prime subscription to a paid subscription.
     */
    PrimePaidUpgrade = "prime_paid_upgrade",
    /**
     * A channel raided the broadcaster's channel.
     */
    Raid = "raid",
    /**
     * A raid was canceled.
     */
    Unraid = "unraid",
    /**
     * A user paid forward a gift subscription.
     */
    PayItForward = "pay_it_forward",
    /**
     * A moderator sent an announcement.
     */
    Announcement = "announcement",
    /**
     * A user earned a new Bits badge tier.
     */
    BitsBadgeTier = "bits_badge_tier",
    /**
     * A user donated to the broadcaster's charity campaign.
     */
    CharityDonation = "charity_donation",
    /**
     * A user shared their watch streak.
     */
    WatchStreak = "watch_streak",
    /**
     * A moderator's moderation anniversary was shared.
     */
    Modiversary = "modiversary",
    /**
     * A summary of gifted Drops was posted.
     */
    GiftedDropsSummary = "gifted_drops_summary",
    /**
     * A user subscribed in another channel of the shared chat session.
     */
    SharedChatSub = "shared_chat_sub",
    /**
     * A user resubscribed in another channel of the shared chat session.
     */
    SharedChatResub = "shared_chat_resub",
    /**
     * A user gifted a subscription to another user in another channel of the shared chat session.
     */
    SharedChatSubGift = "shared_chat_sub_gift",
    /**
     * A user gifted subscriptions to the community in another channel of the shared chat session.
     */
    SharedChatCommunitySubGift = "shared_chat_community_sub_gift",
    /**
     * A user continued a gift subscription as a paid subscription in another channel of the shared chat session.
     */
    SharedChatGiftPaidUpgrade = "shared_chat_gift_paid_upgrade",
    /**
     * A user converted a Prime subscription to a paid subscription in another channel of the shared chat session.
     */
    SharedChatPrimePaidUpgrade = "shared_chat_prime_paid_upgrade",
    /**
     * A channel raided the broadcaster's channel in another channel of the shared chat session.
     */
    SharedChatRaid = "shared_chat_raid",
    /**
     * A user paid forward a gift subscription in another channel of the shared chat session.
     */
    SharedChatPayItForward = "shared_chat_pay_it_forward",
    /**
     * A moderator sent an announcement in another channel of the shared chat session.
     */
    SharedChatAnnouncement = "shared_chat_announcement",
    /**
     * A moderator's moderation anniversary was shared in another channel of the shared chat session.
     */
    SharedChatModiversary = "shared_chat_modiversary",
    /**
     * A summary of gifted Drops was posted in another channel of the shared chat session.
     */
    SharedChatGiftedDropsSummary = "shared_chat_gifted_drops_summary",
    /**
     * A notice type that this version of the subscription type doesn't describe.
     *
     * @remarks Every notice object is **null**.
     */
    Unknown = "unknown",
}

/**
 * Information about the sub event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationSub {
    /**
     * The type of subscription plan being used.
     */
    sub_tier: ChannelSubscriptionTier;
    /**
     * Indicates if the subscription was obtained through Amazon Prime.
     */
    is_prime: boolean;
    /**
     * The number of months the subscription is for.
     */
    duration_months: number;
    /**
     * Whether the notice is for the start of a free trial.
     *
     * @remarks Is **true** if the user started a free trial.
     * A trial start is usually a `sub` notice, but it's a `resub` notice if the user subscribed to the channel
     * before through Prime or a gift.
     */
    is_free_trial: boolean;
}

/**
 * Information about the resub event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationResub {
    /**
     * The total number of months the user has subscribed.
     */
    cumulative_months: number;
    /**
     * The number of months the subscription is for.
     */
    duration_months: number;
    /**
     * The number of consecutive months the user has been subscribed.
     *
     * @remarks Is **null** if the user chose not to share their streak.
     */
    streak_months: number|null;
    /**
     * The type of subscription plan being used.
     */
    sub_tier: ChannelSubscriptionTier;
    /**
     * Whether this subscription is a Prime subscription.
     */
    is_prime: boolean;
    /**
     * Whether the resub was a result of a gift.
     */
    is_gift: boolean;
    /**
     * Whether the gift was anonymous.
     *
     * @remarks Is **null** if `is_gift` is **false**.
     */
    gifter_is_anonymous: boolean|null;
    /**
     * The user ID of the subscription gifter.
     *
     * @remarks Is **null** if `is_gift` is **false** or the gift was anonymous.
     */
    gifter_user_id: string|null;
    /**
     * The username of the subscription gifter.
     *
     * @remarks Is **null** if `is_gift` is **false** or the gift was anonymous.
     */
    gifter_user_name: string|null;
    /**
     * The user login of the subscription gifter.
     *
     * @remarks Is **null** if `is_gift` is **false** or the gift was anonymous.
     */
    gifter_user_login: string|null;
    /**
     * Whether the notice is for the start of a free trial.
     *
     * @remarks Is **true** if the user started a free trial.
     * A trial start is usually a `sub` notice, but it's a `resub` notice if the user subscribed to the channel
     * before through Prime or a gift.
     */
    is_free_trial: boolean;
}

/**
 * Information about the gift sub event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationSubGift {
    /**
     * The number of months the subscription is for.
     */
    duration_months: number;
    /**
     * The number of gifts the gifter has given in this channel.
     *
     * @remarks Is **null** if the gifter is anonymous.
     * Is **0** if the gifter chose not to share their gift count or the count isn't available.
     */
    cumulative_total: number|null;
    /**
     * The user ID of the subscription gift recipient.
     */
    recipient_user_id: string;
    /**
     * The username of the subscription gift recipient.
     */
    recipient_user_name: string;
    /**
     * The user login of the subscription gift recipient.
     */
    recipient_user_login: string;
    /**
     * The type of subscription plan being used.
     */
    sub_tier: ChannelSubscriptionTier;
    /**
     * The ID of the associated community gift.
     *
     * @remarks Null if not associated with a community gift.
     */
    community_gift_id: string|null;
}

/**
 * Information about the community gift sub event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationCommunitySubGift {
    /**
     * The ID of the associated community gift.
     */
    id: string;
    /**
     * Number of subscriptions being gifted.
     */
    total: number;
    /**
     * The type of subscription plan being used.
     */
    sub_tier: ChannelSubscriptionTier;
    /**
     * The number of gifts the gifter has given in this channel.
     *
     * @remarks Is **null** if the gifter is anonymous.
     * Is **0** if the gifter chose not to share their gift count or the count isn't available.
     */
    cumulative_total: number|null;
}

/**
 * Information about the gift paid upgrade event, where a user who received a gift subscription continues it as a paid
 * subscription.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationGiftPaidUpgrade {
    /**
     * Whether the gift was given anonymously.
     */
    gifter_is_anonymous: boolean;
    /**
     * The user ID of the user who gifted the subscription.
     *
     * @remarks Null if anonymous.
     */
    gifter_user_id: string|null;
    /**
     * The username of the user who gifted the subscription.
     *
     * @remarks Null if anonymous.
     */
    gifter_user_name: string|null;
    /**
     * The user login of the user who gifted the subscription.
     *
     * @remarks Null if anonymous.
     */
    gifter_user_login: string|null;
}

/**
 * Information about the Prime paid upgrade event, where a user converts a Prime subscription to a paid subscription.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationPrimePaidUpgrade {
    /**
     * The type of subscription plan being used.
     */
    sub_tier: ChannelSubscriptionTier;
}

/**
 * Information about the pay it forward event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationPayItForward {
    /**
     * The user login of the user who received the chatter's gift subscription.
     *
     * @remarks Is **null** if the gift was paid forward to the community.
     */
    recipient_user_login: string|null;
    /**
     * The username of the user who received the chatter's gift subscription.
     *
     * @remarks Is **null** if the gift was paid forward to the community.
     */
    recipient_user_name: string|null;
    /**
     * The user ID of the user who received the chatter's gift subscription.
     *
     * @remarks Is **null** if the gift was paid forward to the community.
     */
    recipient_user_id: string|null;
    /**
     * Whether the user who originally gifted the chatter's subscription did so anonymously.
     */
    gifter_is_anonymous: boolean;
    /**
     * The user ID of the user who originally gifted the subscription that the chatter is paying forward.
     *
     * @remarks Is **null** if that gift was anonymous.
     */
    gifter_user_id: string|null;
    /**
     * The username of the user who originally gifted the subscription that the chatter is paying forward.
     *
     * @remarks Is **null** if that gift was anonymous.
     */
    gifter_user_name: string|null;
    /**
     * The user login of the user who originally gifted the subscription that the chatter is paying forward.
     *
     * @remarks Is **null** if that gift was anonymous.
     */
    gifter_user_login: string|null;
}

/**
 * Information about the raid event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationRaid extends EventUser {
    /**
     * The number of viewers raiding this channel from the broadcaster's channel.
     */
    viewer_count: number;
    /**
     * Profile image URL of the broadcaster raiding this channel.
     */
    profile_image_url: string;
}

/**
 * Information about the announcement event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationAnnouncement {
    /**
     * The color used to highlight the announcement.
     *
     * @remarks Is an empty string if the announcement was sent without a color.
     */
    color: ChannelChatNotificationAnnouncementColor|"";
}

/**
 * Information about the Bits badge tier event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationBitsBadgeTier {
    /**
     * The tier of the Bits badge the user just earned.
     *
     * @remarks For example, 100, 1000, or 10000.
     */
    tier: number;
}

/**
 * Information about the charity donation event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationCharityDonation {
    /**
     * Name of the charity.
     */
    charity_name: string;
    /**
     * An object that contains the amount of money that the user paid.
     */
    amount: CharityAmountData;
}

/**
 * Information about the Watch Streak event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationWatchStreak {
    /**
     * The number of consecutive broadcasts for which the user has been watching.
     */
    streak_count: number;
    /**
     * The number of channel points awarded for the Watch Streak milestone.
     */
    channel_points_awarded: number;
}

/**
 * Information about the modiversary event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationModiversary {
    /**
     * The number of months the user has been a moderator in this channel.
     */
    months: number;
}

/**
 * Information about the gifted Drops summary event.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationGiftedDropsSummary {
    /**
     * The number of users who received a gifted Drop.
     */
    recipient_count: number;
}

/**
 * The `channel.chat.notification` subscription type sends a notification when an event that appears in chat occurs,
 * such as someone subscribing to the channel or a subscription is gifted.
 *
 * @remarks If the user in *user_id* isn't already joined to the chat room, this subscription counts toward that user's
 * chat join limits.
 * The subscription request fails with **403 Forbidden** if the user in *user_id* is banned from the broadcaster's chat
 * room, or if the user in *user_id* or the broadcaster is suspended.
 * If the user in *user_id* is later banned from the chat room, the subscription is revoked with the status
 * **chat_user_banned**.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationEvent extends EventBroadcaster {
    /**
     * The user ID of the user that sent the message.
     *
     * @remarks Is **null** if `chatter_is_anonymous` is **true**.
     */
    chatter_user_id: string|null;
    /**
     * The display name of the user that sent the message.
     *
     * @remarks Is **null** if `chatter_is_anonymous` is **true**.
     */
    chatter_user_name: string|null;
    /**
     * The user login of the user that sent the message.
     *
     * @remarks Is **null** if `chatter_is_anonymous` is **true**.
     */
    chatter_user_login: string|null;
    /**
     * Whether the chatter is anonymous.
     */
    chatter_is_anonymous: boolean;
    /**
     * The color of the user's name in the chat room.
     */
    color: string;
    /**
     * The list of chat badges for the chatter in the broadcaster's channel.
     *
     * @remarks For a notice from another channel in a shared chat session, `source_badges` contains the chatter's
     * badges in that channel.
     */
    badges: ChannelChatBadge[];
    /**
     * The message Twitch shows in the chat room for this notice.
     *
     * @remarks Is an empty string for announcements; the announcement's text is in `message`.
     */
    system_message: string;
    /**
     * A UUID that identifies the message.
     */
    message_id: string;
    /**
     * The structured chat message.
     */
    message: ChannelChatNotificationMessage;
    /**
     * The type of notice.
     */
    notice_type: ChannelChatNotificationNoticeType;
    /**
     * Information about the sub event.
     *
     * @remarks Null if `notice_type` is not `sub`.
     */
    sub: ChannelChatNotificationSub|null;
    /**
     * Information about the resub event.
     *
     * @remarks Null if `notice_type` is not `resub`.
     */
    resub: ChannelChatNotificationResub|null;
    /**
     * Information about the gift sub event.
     *
     * @remarks Null if notice_type is not sub_gift.
     */
    sub_gift: ChannelChatNotificationSubGift|null;
    /**
     * Information about the community gift sub event.
     *
     * @remarks Null if `notice_type` is not `community_sub_gift`.
     */
    community_sub_gift: ChannelChatNotificationCommunitySubGift|null;
    /**
     * Information about the gift paid upgrade event, where a user who received a gift subscription continues it as a
     * paid subscription.
     *
     * @remarks Null if `notice_type` is not `gift_paid_upgrade`.
     */
    gift_paid_upgrade: ChannelChatNotificationGiftPaidUpgrade|null;
    /**
     * Information about the Prime paid upgrade event, where a user converts a Prime subscription to a paid
     * subscription.
     *
     * @remarks Null if `notice_type` is not `prime_paid_upgrade`.
     */
    prime_paid_upgrade: ChannelChatNotificationPrimePaidUpgrade|null;
    /**
     * Information about the pay it forward event.
     *
     * @remarks Null if `notice_type` is not `pay_it_forward`
     */
    pay_it_forward: ChannelChatNotificationPayItForward|null;
    /**
     * Information about the raid event.
     *
     * @remarks Null if `notice_type` is not `raid`
     */
    raid: ChannelChatNotificationRaid|null;
    /**
     * Returns an empty payload if `notice_type` is `unraid`, otherwise returns null.
     */
    unraid: Record<string, never>|null;
    /**
     * Information about the announcement event.
     *
     * @remarks Null if `notice_type` is not `announcement`
     */
    announcement: ChannelChatNotificationAnnouncement|null;
    /**
     * Information about the Bits badge tier event.
     *
     * @remarks Null if `notice_type` is not `bits_badge_tier`
     */
    bits_badge_tier: ChannelChatNotificationBitsBadgeTier|null;
    /**
     * Information about the charity donation event.
     *
     * @remarks Null if `notice_type` is not `charity_donation`.
     */
    charity_donation: ChannelChatNotificationCharityDonation|null;
    /**
     * Information about the Watch Streak event.
     *
     * @remarks Null if `notice_type` is not `watch_streak`.
     */
    watch_streak: ChannelChatNotificationWatchStreak|null;
    /**
     * Information about the modiversary event.
     *
     * @remarks Null if `notice_type` is not `modiversary`.
     */
    modiversary: ChannelChatNotificationModiversary|null;
    /**
     * Information about the gifted Drops summary event.
     *
     * @remarks Null if `notice_type` is not `gifted_drops_summary`
     */
    gifted_drops_summary: ChannelChatNotificationGiftedDropsSummary|null;
    /**
     * The broadcaster user ID of the channel the message was sent from.
     *
     * @remarks Is null when the message notification happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_broadcaster_user_id: string|null;
    /**
     * The username of the broadcaster of the channel the message was sent from.
     *
     * @remarks Is null when the message notification happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_broadcaster_user_name: string|null;
    /**
     * The login of the broadcaster of the channel the message was sent from.
     *
     * @remarks Is null when the message notification happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_broadcaster_user_login: string|null;
    /**
     * The UUID that identifies the source message from the channel the message was sent from.
     *
     * @remarks Is null when the message happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_message_id: string|null;
    /**
     * The list of chat badges for the chatter in the channel the message was sent from.
     *
     * @remarks Is null when the message happens in the same channel as the broadcaster.
     * Is not null when in a shared chat session, and the action happens in the channel of a participant other than the
     * broadcaster.
     */
    source_badges: ChannelChatBadge[]|null;
    /**
     * Whether the notification is only sent to the source channel.
     *
     * @remarks Is **null** if the notification is not in a shared chat session.
     */
    is_source_only: boolean|null;
    /**
     * Information about the `shared_chat_sub` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_sub`.
     * This field has the same information as the `sub` field but for a notice that happened for a channel in a shared
     * chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_sub: ChannelChatNotificationSub|null;
    /**
     * Information about the `shared_chat_resub` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_resub`.
     * This field has the same information as the `resub` field but for a notice that happened for a channel in a shared
     * chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_resub: ChannelChatNotificationResub|null;
    /**
     * Information about the `shared_chat_sub_gift` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_sub_gift`.
     * This field has the same information as the `sub_gift` field but for a notice that happened for a channel in a
     * shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_sub_gift: ChannelChatNotificationSubGift|null;
    /**
     * Information about the `shared_chat_community_sub_gift` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_community_sub_gift`.
     * This field has the same information as the `community_sub_gift` field but for a notice that happened for a
     * channel in a shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_community_sub_gift: ChannelChatNotificationCommunitySubGift|null;
    /**
     * Information about the `shared_chat_gift_paid_upgrade` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_gift_paid_upgrade`.
     * This field has the same information as the `gift_paid_upgrade` field but for a notice that happened for a channel
     * in a shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_gift_paid_upgrade: ChannelChatNotificationGiftPaidUpgrade|null;
    /**
     * Information about the `shared_chat_prime_paid_upgrade` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_prime_paid_upgrade`.
     * This field has the same information as the `prime_paid_upgrade` field but for a notice that happened for a
     * channel in a shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_prime_paid_upgrade: ChannelChatNotificationPrimePaidUpgrade|null;
    /**
     * Information about the `shared_chat_pay_it_forward` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_pay_it_forward`.
     * This field has the same information as the `pay_it_forward` field but for a notice that happened for a channel in
     * a shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_pay_it_forward: ChannelChatNotificationPayItForward|null;
    /**
     * Information about the `shared_chat_raid` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_raid`.
     * This field has the same information as the `raid` field but for a notice that happened for a channel in a shared
     * chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_raid: ChannelChatNotificationRaid|null;
    /**
     * Information about the `shared_chat_announcement` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_announcement`.
     * This field has the same information as the `announcement` field but for a notice that happened for a channel in a
     * shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_announcement: ChannelChatNotificationAnnouncement|null;
    /**
     * Information about the `shared_chat_modiversary` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_modiversary`.
     * This field has the same information as the `modiversary` field but for a notice that happened for a channel in a
     * shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_modiversary: ChannelChatNotificationModiversary|null;
    /**
     * Information about the `shared_chat_gifted_drops_summary` event.
     *
     * @remarks Is null if `notice_type` is not `shared_chat_gifted_drops_summary`.
     * This field has the same information as the `gifted_drops_summary` field but for a notice that happened for a
     * channel in a shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_gifted_drops_summary: ChannelChatNotificationGiftedDropsSummary|null;
}

/**
 * The color used to highlight the announcement.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export enum ChannelChatNotificationAnnouncementColor {
    /**
     * The default if a Send Chat Announcement request doesn't specify a color.
     */
    Primary = "PRIMARY",
    /**
     * Blue.
     */
    Blue = "BLUE",
    /**
     * Green.
     */
    Green = "GREEN",
    /**
     * Orange.
     */
    Orange = "ORANGE",
    /**
     * Purple.
     */
    Purple = "PURPLE",
}

/**
 * The type of message fragment.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export enum ChannelChatNotificationMessageFragmentType {
    /**
     * The fragment is plain text.
     */
    Text = "text",
    /**
     * The fragment is an emote.
     */
    Emote = "emote",
    /**
     * The fragment is a mention of a user.
     */
    Mention = "mention",
}

/**
 * A fragment of the chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationMessageFragment {
    /**
     * The type of message fragment.
     */
    type: ChannelChatNotificationMessageFragmentType;
    /**
     * Message text in fragment.
     */
    text: string;
    /**
     * Always **null**.
     *
     * @remarks Notification messages don't contain Cheermotes.
     */
    cheermote: null;
    /**
     * Metadata pertaining to the emote.
     */
    emote: ChannelChatMessageFragmentEmote|null;
    /**
     * Metadata pertaining to the mention.
     */
    mention: EventUser|null;
}

/**
 * The structured chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/chat#channel-chat-notification
 */
export interface ChannelChatNotificationMessage {
    /**
     * The chat message in plain text.
     */
    text: string;
    /**
     * Ordered list of chat message fragments.
     */
    fragments: ChannelChatNotificationMessageFragment[];
}
