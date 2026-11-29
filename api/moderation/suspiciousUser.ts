import type {RESTResponseBody} from "../common";

/**
 * The type of suspicious status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-suspicious-status-to-chat-user
 */
export enum APISuspiciousUserStatus {
    /**
     * The user is monitored; their messages appear in chat.
     */
    ActiveMonitoring = "ACTIVE_MONITORING",
    /**
     * The user is restricted; their messages are withheld from chat.
     */
    Restricted = "RESTRICTED",
}

/**
 * The type of suspicious user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-suspicious-status-to-chat-user
 */
export enum APISuspiciousUserType {
    /**
     * The status was added manually by the broadcaster or a moderator.
     */
    ManuallyAdded = "MANUALLY_ADDED",
    /**
     * Twitch detected the user as a possible ban evader.
     */
    DetectedBanEvader = "DETECTED_BAN_EVADER",
    /**
     * Twitch detected the user as a suspicious chatter.
     */
    DetectedSusChatter = "DETECTED_SUS_CHATTER",
    /**
     * The user is banned in a channel that shares a chat session with the broadcaster.
     */
    BannedInSharedChannel = "BANNED_IN_SHARED_CHANNEL",
    /**
     * A type that isn't listed here.
     */
    UnknownType = "UNKNOWN_TYPE",
}

/**
 * An item in the list of one object containing information about the suspicious user action.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-suspicious-status-to-chat-user
 */
export interface APISuspiciousUser {
    /**
     * The ID of the user being given the suspicious status.
     */
    user_id: string;
    /**
     * The user ID of the broadcaster indicating in which channel the status is being applied.
     */
    broadcaster_id: string;
    /**
     * The user ID of the moderator who applied the last status.
     */
    moderator_id: string;
    /**
     * The timestamp of the last time this user’s status was updated.
     */
    updated_at: string;
    /**
     * The type of suspicious status.
     */
    status: APISuspiciousUserStatus;
    /**
     * An array of strings representing the type(s) of suspicious user this is.
     */
    types: APISuspiciousUserType[];
}

/**
 * An item in the list of one object containing information about the suspicious user action.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-suspicious-status-from-chat-user
 */
export interface APIRemovedSuspiciousUser extends Omit<APISuspiciousUser, "status"> {
    /**
     * The type of suspicious status.
     */
    status: "NO_TREATMENT";
}

/**
 * The query parameters for the *Add Suspicious Status to Chat User* endpoint.
 *
 * @remarks Adds a suspicious user status to a chatter on the broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-suspicious-status-to-chat-user
 */
export interface RESTPostSuspiciousStatusToChatUserQueryParams {
    /**
     * The user ID of the broadcaster, indicating the channel where the status is being applied.
     */
    broadcaster_id: string;
    /**
     * The user ID of the moderator who is applying the status.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * The request body for the *Add Suspicious Status to Chat User* endpoint.
 *
 * @remarks Adds a suspicious user status to a chatter on the broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-suspicious-status-to-chat-user
 */
export interface RESTPostSuspiciousStatusToChatUserRequestBody {
    /**
     * The ID of the user being given the suspicious status.
     */
    user_id: string;
    /**
     * The type of suspicious status.
     */
    status: APISuspiciousUserStatus;
}

/**
 * An array with one object containing information about the suspicious user action.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-suspicious-status-to-chat-user
 */
export interface RESTPostSuspiciousStatusToChatUserResponseBody extends RESTResponseBody<APISuspiciousUser> {}

/**
 * The query parameters for the *Remove Suspicious Status From Chat User* endpoint.
 *
 * @remarks Remove a suspicious user status from a chatter on broadcaster's channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-suspicious-status-from-chat-user
 */
export interface RESTDeleteSuspiciousStatusFromChatUserQueryParams {
    /**
     * The user ID of the broadcaster, indicating the channel where the status is being removed.
     */
    broadcaster_id: string;
    /**
     * The user ID of the moderator who is removing the status.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the user having the suspicious status removed.
     */
    user_id: string;
}

/**
 * An array with one object containing information about the suspicious user action.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-suspicious-status-from-chat-user
 */
export interface RESTDeleteSuspiciousStatusFromChatUserResponseBody extends RESTResponseBody<APIRemovedSuspiciousUser> {}
