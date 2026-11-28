import type {EventBroadcaster} from "../common";

/**
 * This setting determines how the guests within a session should be laid out within a group browser source.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-settings-update
 */
export enum ChannelGuestStarSettingsGroupLayout {
    /**
     * All live guests are tiled within the browser source with the same size.
     */
    Tiled = "tiled",
    /**
     * All live guests are tiled within the browser source with the same size.
     *
     * @remarks If there is an active screen share, it is sized larger than the other guests.
     */
    Screenshare = "screenshare",
    /**
     * Indicates the group layout will contain all participants in a top-aligned horizontal stack.
     */
    HorizontalTop = "horizontal_top",
    /**
     * Indicates the group layout will contain all participants in a bottom-aligned horizontal stack.
     */
    HorizontalBottom = "horizontal_bottom",
    /**
     * Indicates the group layout will contain all participants in a left-aligned vertical stack.
     */
    VerticalLeft = "vertical_left",
    /**
     * Indicates the group layout will contain all participants in a right-aligned vertical stack.
     */
    VerticalRight = "vertical_right",
}

/**
 * The `channel.guest_star_settings.update` subscription type sends a notification each time the broadcaster saves their
 * Guest Star preferences.
 *
 * @remarks The event contains the current value of each setting, not only the ones that changed.
 * Twitch sends the notification even if none of these values changed, for example when the broadcaster saves a Guest
 * Star preference that this event doesn't include.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-settings-update
 */
export interface ChannelGuestStarSettingsUpdateEvent extends EventBroadcaster {
    /**
     * Flag determining if {@link
     * https://help.twitch.tv/s/article/stream-together#settings:~:text=Stream%20Together%20mods%20can%20take%20actions%20like%20inviting%20guests%2C%20reporting%20guests%2C%20removing%20guests%2C%20muting%20guests%2C%20and%20turning%20off%20guests%20video.
     *
     * @remarks Guest Star moderators} can make a guest live once the guest is assigned to a slot.
     */
    is_moderator_send_live_enabled: boolean;
    /**
     * Number of slots the Guest Star call interface will allow the host to add to a call.
     */
    slot_count: number;
    /**
     * Flag determining if browser sources subscribed to sessions on this channel should output audio.
     */
    is_browser_source_audio_enabled: boolean;
    /**
     * This setting determines how the guests within a session should be laid out within a group browser source.
     */
    group_layout: ChannelGuestStarSettingsGroupLayout;
}
