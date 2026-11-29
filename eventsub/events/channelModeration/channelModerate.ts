import type {EventBroadcaster, EventModerator, EventUser} from "../common";

/**
 * The type of action.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export enum ChannelModerateAction {
    /**
     * A user was banned.
     */
    Ban = "ban",
    /**
     * A user was put in a timeout.
     */
    Timeout = "timeout",
    /**
     * A user was unbanned.
     */
    Unban = "unban",
    /**
     * A user's timeout was removed.
     */
    Untimeout = "untimeout",
    /**
     * The chat was cleared.
     */
    Clear = "clear",
    /**
     * Emote-only mode was turned on.
     */
    EmoteOnly = "emoteonly",
    /**
     * Emote-only mode was turned off.
     */
    EmoteOnlyOff = "emoteonlyoff",
    /**
     * Followers-only mode was turned on.
     */
    Followers = "followers",
    /**
     * Followers-only mode was turned off.
     */
    FollowersOff = "followersoff",
    /**
     * Unique chat mode was turned on.
     */
    UniqueChat = "uniquechat",
    /**
     * Unique chat mode was turned off.
     */
    UniqueChatOff = "uniquechatoff",
    /**
     * Slow mode was turned on.
     */
    Slow = "slow",
    /**
     * Slow mode was turned off.
     */
    SlowOff = "slowoff",
    /**
     * Subscribers-only mode was turned on.
     */
    Subscribers = "subscribers",
    /**
     * Subscribers-only mode was turned off.
     */
    SubscribersOff = "subscribersoff",
    /**
     * A raid was canceled.
     */
    Unraid = "unraid",
    /**
     * A chat message was deleted.
     */
    Delete = "delete",
    /**
     * The VIP role was removed from a user.
     */
    UnVIP = "unvip",
    /**
     * A user was given the VIP role.
     */
    VIP = "vip",
    /**
     * A raid was started.
     */
    Raid = "raid",
    /**
     * A term was added to the blocked terms.
     */
    AddBlockedTerm = "add_blocked_term",
    /**
     * A term was added to the permitted terms.
     */
    AddPermittedTerm = "add_permitted_term",
    /**
     * A term was removed from the blocked terms.
     */
    RemoveBlockedTerm = "remove_blocked_term",
    /**
     * A term was removed from the permitted terms.
     */
    RemovePermittedTerm = "remove_permitted_term",
    /**
     * A user was given the moderator role.
     */
    Mod = "mod",
    /**
     * The moderator role was removed from a user.
     */
    Unmod = "unmod",
    /**
     * An unban request was approved.
     */
    ApproveUnbanRequest = "approve_unban_request",
    /**
     * An unban request was denied.
     */
    DenyUnbanRequest = "deny_unban_request",
    /**
     * A user was banned in another channel of the shared chat session.
     */
    SharedChatBan = "shared_chat_ban",
    /**
     * A user was put in a timeout in another channel of the shared chat session.
     */
    SharedChatTimeout = "shared_chat_timeout",
    /**
     * A user's timeout was removed in another channel of the shared chat session.
     */
    SharedChatUntimeout = "shared_chat_untimeout",
    /**
     * A user was unbanned in another channel of the shared chat session.
     */
    SharedChatUnban = "shared_chat_unban",
    /**
     * A chat message was deleted in another channel of the shared chat session.
     */
    SharedChatDelete = "shared_chat_delete",
}

/**
 * Metadata associated with the followers command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateFollowers {
    /**
     * The length of time, in minutes, that the followers must have followed the broadcaster to participate in the chat
     * room.
     */
    follow_duration_minutes: number;
}

/**
 * Metadata associated with the slow command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateSlow {
    /**
     * The amount of time, in seconds, that users need to wait between sending messages.
     */
    wait_time_seconds: number;
}

/**
 * Metadata associated with the vip command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateVIP extends EventUser {}

/**
 * Metadata associated with the ban command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateBan extends EventUser {
    /**
     * The reason given for the ban.
     *
     * @remarks Is an empty string if no reason was given.
     */
    reason: string|null;
}

/**
 * Metadata associated with the timeout command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateTimeout extends EventUser{
    /**
     * The reason given for the timeout.
     *
     * @remarks Is an empty string if no reason was given.
     */
    reason: string|null;
    /**
     * The time at which the timeout ends.
     */
    expires_at: string;
}

/**
 * Metadata associated with the raid command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateRaid extends EventUser {
    /**
     * The viewer count.
     */
    viewer_count: number;
}

/**
 * Metadata associated with the delete command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateDelete extends EventUser {
    /**
     * The ID of the message being deleted.
     */
    message_id: string;
    /**
     * The message body of the message being deleted.
     */
    message_body: string;
}

/**
 * The actions that can be performed on an AutoMod term.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export enum ChannelModerateAutomodTermAction {
    /**
     * The terms were added.
     */
    Add = "add",
    /**
     * The terms were removed.
     */
    Remove = "remove",
}

/**
 * The lists that an AutoMod term can belong to.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export enum ChannelModerateAutomodTermList {
    /**
     * The list of blocked terms.
     */
    Blocked = "blocked",
    /**
     * The list of permitted terms.
     */
    Permitted = "permitted",
}

/**
 * Metadata associated with the automod terms changes.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateAutomodTerms {
    /**
     * Either “add” or “remove”.
     */
    action: ChannelModerateAutomodTermAction;
    /**
     * Either “blocked” or “permitted”.
     */
    list: ChannelModerateAutomodTermList;
    /**
     * Terms being added or removed.
     */
    terms: string[];
    /**
     * Whether the terms were added due to an Automod message approve/deny action.
     */
    from_automod: boolean;
}

/**
 * Metadata associated with an unban request.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateUnbanRequest extends EventUser {
    /**
     * Whether the unban request was approved or denied.
     */
    is_approved: boolean;
    /**
     * The message included by the moderator explaining their approval or denial.
     */
    moderator_message: string;
}

/**
 * The `channel.moderate` subscription type sends a notification when a moderator performs a moderation action in a
 * channel.
 *
 * @remarks Some of these actions affect chatters in other channels during Shared Chat.
 * A single change can send more than one notification.
 * For example, making a VIP a moderator sends an **unvip** and a **mod** notification, making a moderator a VIP in
 * Twitch chat or on the Twitch website sends an **unmod** and a **vip** notification, approving an unban request sends
 * an **approve_unban_request** and an **unban** notification, and banning or timing out a moderator also removes their
 * moderator status, which sends an **unmod** notification.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate
 */
export interface ChannelModerateEvent extends EventBroadcaster, EventModerator {
    /**
     * The ID of the channel where the action originally occurred.
     *
     * @remarks Is **null** unless the action happened in another channel in the broadcaster's Shared Chat session (the
     * **shared_chat_ban**, **shared_chat_timeout**, **shared_chat_unban**, **shared_chat_untimeout** and
     * **shared_chat_delete** actions).
     */
    source_broadcaster_user_id: string|null;
    /**
     * The login of the channel where the action originally occurred.
     *
     * @remarks Is **null** unless the action happened in another channel in the broadcaster's Shared Chat session (the
     * **shared_chat_** actions).
     */
    source_broadcaster_user_login: string|null;
    /**
     * The channel in which the action originally occurred.
     *
     * @remarks Is **null** when the moderator action happens in the same channel as the broadcaster.
     * Is not **null** when in a shared chat session, and the action happens in the channel of a participant other than
     * the broadcaster.
     */
    source_broadcaster_user_name: string|null;
    /**
     * The type of action: Possible values are.
     */
    action: ChannelModerateAction;
    /**
     * Metadata associated with the followers command.
     */
    followers: ChannelModerateFollowers|null;
    /**
     * Metadata associated with the slow command.
     */
    slow: ChannelModerateSlow|null;
    /**
     * Metadata associated with the vip command.
     */
    vip: EventUser|null;
    /**
     * Metadata associated with the unvip command.
     */
    unvip: EventUser|null;
    /**
     * Metadata associated with the mod command.
     */
    mod: EventUser|null;
    /**
     * Metadata associated with the unmod command.
     */
    unmod: EventUser|null;
    /**
     * Metadata associated with the ban command.
     */
    ban: ChannelModerateBan|null;
    /**
     * Metadata associated with the unban command.
     */
    unban: EventUser|null;
    /**
     * Metadata associated with the timeout command.
     */
    timeout: ChannelModerateTimeout|null;
    /**
     * Metadata associated with the untimeout command.
     */
    untimeout: EventUser|null;
    /**
     * Metadata associated with the raid command.
     */
    raid: ChannelModerateRaid|null;
    /**
     * Metadata associated with the unraid command.
     */
    unraid: EventUser|null;
    /**
     * Metadata associated with the delete command.
     */
    delete: ChannelModerateDelete|null;
    /**
     * Metadata associated with the automod terms changes.
     *
     * @remarks Changes to blocked terms that the broadcaster marks as private don't send a notification.
     */
    automod_terms: ChannelModerateAutomodTerms|null;
    /**
     * Metadata associated with an unban request.
     */
    unban_request: ChannelModerateUnbanRequest|null;
    /**
     * Information about the `shared_chat_ban` event.
     *
     * @remarks Is null if `action` is not `shared_chat_ban`.
     * This field has the same information as the `ban` field but for an action that happened for a channel in a shared
     * chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_ban: ChannelModerateBan|null;
    /**
     * Information about the `shared_chat_unban` event.
     *
     * @remarks Is null if `action` is not `shared_chat_unban`.
     * This field has the same information as the `unban` field but for an action that happened for a channel in a shared
     * chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_unban: EventUser|null;
    /**
     * Information about the `shared_chat_timeout` event.
     *
     * @remarks Is null if `action` is not `shared_chat_timeout`.
     * This field has the same information as the `timeout` field but for an action that happened for a channel in a
     * shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_timeout: ChannelModerateTimeout|null;
    /**
     * Information about the `shared_chat_untimeout` event.
     *
     * @remarks Is null if `action` is not `shared_chat_untimeout`.
     * This field has the same information as the `untimeout` field but for an action that happened for a channel in a
     * shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_untimeout: EventUser|null;
    /**
     * Information about the `shared_chat_delete` event.
     *
     * @remarks Is null if `action` is not `shared_chat_delete`.
     * This field has the same information as the `delete` field but for an action that happened for a channel in a
     * shared chat session other than the broadcaster in the subscription condition.
     */
    shared_chat_delete: ChannelModerateDelete|null;
}

/**
 * The action performed.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate-v2
 */
export enum ChannelModerateActionV2 {
    /**
     * A user was banned.
     */
    Ban = "ban",
    /**
     * A user was put in a timeout.
     */
    Timeout = "timeout",
    /**
     * A user was unbanned.
     */
    Unban = "unban",
    /**
     * A user's timeout was removed.
     */
    Untimeout = "untimeout",
    /**
     * The chat was cleared.
     */
    Clear = "clear",
    /**
     * Emote-only mode was turned on.
     */
    EmoteOnly = "emoteonly",
    /**
     * Emote-only mode was turned off.
     */
    EmoteOnlyOff = "emoteonlyoff",
    /**
     * Followers-only mode was turned on.
     */
    Followers = "followers",
    /**
     * Followers-only mode was turned off.
     */
    FollowersOff = "followersoff",
    /**
     * Unique chat mode was turned on.
     */
    UniqueChat = "uniquechat",
    /**
     * Unique chat mode was turned off.
     */
    UniqueChatOff = "uniquechatoff",
    /**
     * Slow mode was turned on.
     */
    Slow = "slow",
    /**
     * Slow mode was turned off.
     */
    SlowOff = "slowoff",
    /**
     * Subscribers-only mode was turned on.
     */
    Subscribers = "subscribers",
    /**
     * Subscribers-only mode was turned off.
     */
    SubscribersOff = "subscribersoff",
    /**
     * A raid was canceled.
     */
    Unraid = "unraid",
    /**
     * A chat message was deleted.
     */
    Delete = "delete",
    /**
     * The VIP role was removed from a user.
     */
    UnVIP = "unvip",
    /**
     * A user was given the VIP role.
     */
    VIP = "vip",
    /**
     * A raid was started.
     */
    Raid = "raid",
    /**
     * A term was added to the blocked terms.
     */
    AddBlockedTerm = "add_blocked_term",
    /**
     * A term was added to the permitted terms.
     */
    AddPermittedTerm = "add_permitted_term",
    /**
     * A term was removed from the blocked terms.
     */
    RemoveBlockedTerm = "remove_blocked_term",
    /**
     * A term was removed from the permitted terms.
     */
    RemovePermittedTerm = "remove_permitted_term",
    /**
     * A user was given the moderator role.
     */
    Mod = "mod",
    /**
     * The moderator role was removed from a user.
     */
    Unmod = "unmod",
    /**
     * An unban request was approved.
     */
    ApproveUnbanRequest = "approve_unban_request",
    /**
     * An unban request was denied.
     */
    DenyUnbanRequest = "deny_unban_request",
    /**
     * A user was sent a warning.
     */
    Warn = "warn",
    /**
     * A user was banned in another channel of the shared chat session.
     */
    SharedChatBan = "shared_chat_ban",
    /**
     * A user was put in a timeout in another channel of the shared chat session.
     */
    SharedChatTimeout = "shared_chat_timeout",
    /**
     * A user's timeout was removed in another channel of the shared chat session.
     */
    SharedChatUntimeout = "shared_chat_untimeout",
    /**
     * A user was unbanned in another channel of the shared chat session.
     */
    SharedChatUnban = "shared_chat_unban",
    /**
     * A chat message was deleted in another channel of the shared chat session.
     */
    SharedChatDelete = "shared_chat_delete",
}

/**
 * Metadata associated with the warn command.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate-v2
 */
export interface ChannelModerateWarn extends EventUser {
    /**
     * Reason given for the warning.
     */
    reason: string|null;
    /**
     * Chat rules cited for the warning.
     */
    chat_rules_cited: string[]|null;
}

/**
 * The `channel.moderate` subscription type sends a notification when a moderator performs a moderation action in a
 * channel.
 *
 * @remarks Some of these actions affect chatters in other channels during Shared Chat.
 * * This is the second version of `channel.moderate` with warnings added.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-moderate-v2
 */
export interface ChannelModerateEventV2 extends Omit<ChannelModerateEvent, "action"> {
    /**
     * The action performed.
     */
    action: ChannelModerateActionV2;
    /**
     * Metadata associated with the warn command.
     */
    warn: ChannelModerateWarn|null;
}
