import type {EventBroadcaster} from "../common";

/**
 * The `channel.cheer` subscription type sends a notification when a user cheers on the specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-cheer
 */
export interface ChannelCheerEvent extends EventBroadcaster {
    /**
     * Whether the user cheered anonymously or not.
     */
    is_anonymous: boolean;
    /**
     * The user ID for the user who cheered on the specified channel.
     *
     * @remarks This is null if `is_anonymous` is true.
     */
    user_id: string|null;
    /**
     * The user login for the user who cheered on the specified channel.
     *
     * @remarks This is null if `is_anonymous` is true.
     */
    user_login: string|null;
    /**
     * The user display name for the user who cheered on the specified channel.
     *
     * @remarks This is null if `is_anonymous` is true.
     */
    user_name: string|null;
    /**
     * The message sent with the cheer.
     *
     * @remarks It includes the Cheermote text, such as **Cheer100**.
     */
    message: string;
    /**
     * The number of Bits cheered.
     */
    bits: number;
}
