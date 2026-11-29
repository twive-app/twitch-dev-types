/**
 * The query parameters for the *Send a Shoutout* endpoint.
 *
 * @remarks Sends a Shoutout to the specified broadcaster.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#send-a-shoutout
 */
export interface RESTPostShoutoutQueryParams {
    /**
     * The ID of the broadcaster that's sending the Shoutout.
     */
    from_broadcaster_id: string;
    /**
     * The ID of the broadcaster that's receiving the Shoutout.
     */
    to_broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that is one of the broadcaster's moderators.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    moderator_id: string;
}
