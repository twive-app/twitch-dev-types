import type {EventUser} from "../common";

/**
 * The `user.authorization.grant` subscription type sends a notification each time a user authorizes your client id.
 *
 * @remarks That's the first time they authorize your app, and again each time they authorize it afterwards through the
 * authorization code, implicit grant, or device code flow.
 * This includes when they grant additional scopes, and when Twitch approves the request without prompting them because
 * they already granted the requested scopes (*force_verify* isn't **true**).
 * Twitch sends the notification when the request is approved, whether or not your app then exchanges the code or gets a
 * token.
 * A repeat authorization has the same payload as the first one.
 * You can't create this subscription with the WebSocket transport.
 * Through a conduit, notifications are delivered to the conduit's shards, including WebSocket shards.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-authorization-grant
 */
export interface UserAuthorizationGrantEvent extends EventUser {
    /**
     * The client_id of the application that was granted user access.
     */
    client_id: string;
}
