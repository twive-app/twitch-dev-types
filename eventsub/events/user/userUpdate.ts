import type {EventUser} from "../common";

/**
 * The `user.update` subscription type sends a notification when a user's display name, email address, or description
 * changes.
 *
 * @remarks Changes to other account settings, such as the username, profile image, banner, language, or email
 * verification status, don't send a notification.
 * The `email` and `email_verified` fields are populated only if the user identified by *user_id* has granted your app
 * the **user:read:email** scope.
 * For a WebSocket subscription, the user access token you used to create the subscription must also belong to that
 * user.
 * Otherwise, `email` is an empty string and `email_verified` is **false**.
 * If the user's email address changed but their display name and description didn't, you receive the notification only
 * if these conditions are met.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-update
 */
export interface UserUpdateEvent extends EventUser {
    /**
     * The user's email address.
     *
     * @remarks The event includes the user's email address only if the app used to request this event type includes the
     * `user:read:email` scope for the user; otherwise, the field is set to an empty string.
     * For a WebSocket subscription, the user access token you used to create the subscription must also belong to the
     * user identified by *user_id*.
     * The field is also an empty string if the user's account doesn't have an email address.
     * See Create EventSub Subscription.
     */
    email: string;
    /**
     * A Boolean value that determines whether Twitch has verified the user's email address.
     *
     * @remarks Is **true** if Twitch has verified the email address; otherwise, false.
     * NOTE: Ignore this field if the `email` field contains an empty string.
     */
    email_verified: boolean;
    /**
     * The user's description.
     */
    description: string;
}
