/**
 * The `user.authorization.revoke` subscription type sends a notification when a user's authorization for your client ID
 * is revoked.
 *
 * @remarks This happens when the user disconnects your app, and also when Twitch revokes the user's authorizations: for
 * example, when the user changes or resets their password, turns on two-factor authentication, or signs out of all
 * sessions, and when the user's account is deleted, disabled, or suspended.
 * The notification doesn't say why the authorization was revoked.
 * Revoking an access token or refresh token doesn't send this notification.
 * Use this subscription to meet government requirements for handling user data, such as GDPR, LGPD, or CCPA.
 * You can't create this subscription with the WebSocket transport.
 * Through a conduit, notifications are delivered to the conduit's shards, including WebSocket shards.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-authorization-revoke
 */
export interface UserAuthorizationRevokeEvent {
    /**
     * The client_id of the application with revoked user access.
     */
    client_id: string;
    /**
     * The ID of the user whose authorization for your client ID was revoked.
     */
    user_id: string;
    /**
     * The login name of the user whose authorization for your client ID was revoked.
     *
     * @remarks This is **null** if the user's account was permanently removed before Twitch sent the notification.
     * When a user deletes their account, the notification still includes their login name.
     */
    user_login: string|null;
    /**
     * The display name of the user whose authorization for your client ID was revoked.
     *
     * @remarks This is **null** if the user's account was permanently removed before Twitch sent the notification.
     * When a user deletes their account, the notification still includes their display name.
     */
    user_name: string|null;
}
