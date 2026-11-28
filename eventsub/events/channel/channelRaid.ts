/**
 * The `channel.raid` subscription type sends a notification when a broadcaster raids another broadcaster's channel.
 *
 * @remarks The notification is sent when the raid starts and viewers are sent to the target channel, either because the
 * broadcaster selected **Raid Now** or because the countdown ended.
 * Creating or canceling a raid doesn't send a notification.
 * Twitch sends the notification only for raids that it alerts the target channel about.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel#channel-raid
 */
export interface ChannelRaidEvent {
    /**
     * The ID of the broadcaster whose channel the raid came from.
     *
     * @remarks One of the broadcaster's editors may have started the raid.
     */
    from_broadcaster_user_id: string;
    /**
     * The login name of the broadcaster whose channel the raid came from.
     */
    from_broadcaster_user_login: string;
    /**
     * The display name of the broadcaster whose channel the raid came from.
     */
    from_broadcaster_user_name: string;
    /**
     * The broadcaster ID that received the raid.
     */
    to_broadcaster_user_id: string;
    /**
     * The broadcaster login that received the raid.
     */
    to_broadcaster_user_login: string;
    /**
     * The broadcaster display name that received the raid.
     */
    to_broadcaster_user_name: string;
    /**
     * The number of viewers in the raid.
     *
     * @remarks This is the number Twitch shows in the raid alert in the target channel's chat.
     * It can include the raiding broadcaster.
     */
    viewers: number;
}
