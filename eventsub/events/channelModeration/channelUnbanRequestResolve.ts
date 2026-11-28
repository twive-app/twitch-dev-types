import type {EventBroadcaster, EventUser} from "../common";

/**
 * The request's resolution.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban-request-resolve
 */
export enum ChannelUnbanRequestResolveStatus {
    /**
     * The broadcaster or a moderator approved the request, or the user was unbanned while the request was pending.
     */
    Approved = "approved",
    /**
     * The user canceled their request.
     */
    Canceled = "canceled",
    /**
     * The broadcaster or a moderator denied the request.
     */
    Denied = "denied",
}

/**
 * The `channel.unban_request.resolve` subscription type sends a notification when an unban request is resolved: the
 * broadcaster or a moderator approves or denies it, the user cancels it, or the user is unbanned while the request is
 * pending, which approves it automatically.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-moderation#channel-unban-request-resolve
 */
export interface ChannelUnbanRequestResolveEvent extends EventBroadcaster, EventUser {
    /**
     * The ID of the unban request.
     */
    id: string;
    /**
     * The ID of the broadcaster or moderator who approved or denied the request.
     *
     * @remarks Is **null** if the user canceled the request, or if the request was approved automatically because the
     * user was unbanned.
     */
    moderator_user_id: string|null;
    /**
     * The login name of the broadcaster or moderator who approved or denied the request.
     *
     * @remarks Is **null** in the same cases as `moderator_user_id`.
     */
    moderator_user_login: string|null;
    /**
     * The display name of the broadcaster or moderator who approved or denied the request.
     *
     * @remarks Is **null** in the same cases as `moderator_user_id`.
     */
    moderator_user_name: string|null;
    /**
     * The text the broadcaster or moderator supplied when approving or denying the request.
     *
     * @remarks Is an empty string if they didn't supply any.
     * Is **null** if the user canceled the request, or if the request was approved automatically because the user was
     * unbanned.
     */
    resolution_text: string|null;
    /**
     * The request's resolution.
     */
    status: ChannelUnbanRequestResolveStatus;
}
