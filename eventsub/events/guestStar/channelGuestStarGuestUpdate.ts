import type {EventBroadcaster} from "../common";
import type {ChannelGuestStar, ChannelGuestStarHost} from "./common";

/**
 * The current state of the user after the update has taken place.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-guest-update
 */
export enum ChannelGuestStarGuestUpdateState {
    /**
     * The guest has transitioned to the invite queue.
     *
     * @remarks This can take place when the guest was previously assigned a slot, but have been removed from the call
     * and are sent back to the invite queue.
     */
    Invited = "invited",
    /**
     * The guest accepted an invitation and is setting up to join the session.
     */
    Accepted = "accepted",
    /**
     * The guest has been assigned a slot in the session, but is not currently seen live in the broadcasting software.
     */
    Backstage = "backstage",
    /**
     * The guest is now live in the host's broadcasting software.
     */
    Live = "live",
    /**
     * The guest was removed from their slot or left the session, or their invite was removed.
     */
    Removed = "removed",
}

/**
 * The `channel.guest_star_guest.update` subscription type sends a notification when a guest or a slot is updated in an
 * active Guest Star session.
 *
 * @remarks Twitch sends a separate notification to each channel taking part in the session.
 * Changes to guests' slots go to the host's channel and to each guest's channel; invite changes go only to the host's
 * channel and to the invited user's channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/guest-star#channel-guest-star-guest-update
 */
export interface ChannelGuestStarGuestUpdateEvent extends EventBroadcaster, ChannelGuestStar, ChannelGuestStarHost {
    /**
     * ID representing the unique session that was started.
     */
    session_id: string;
    /**
     * The user ID of the user who made the change: the host, one of the host's {@link
     * https://help.twitch.tv/s/article/stream-together#settings:~:text=Stream%20Together%20mods%20can%20take%20actions%20like%20inviting%20guests%2C%20reporting%20guests%2C%20removing%20guests%2C%20muting%20guests%2C%20and%20turning%20off%20guests%20video.
     *
     * @remarks Guest Star moderators}, or another participant in the session.
     * When Twitch makes the change automatically, such as moving a disconnected guest back to the invite queue, this is
     * the host.
     * **null** if the guest made the change themselves.
     */
    moderator_user_id: string|null;
    /**
     * The display name of the user who made the change.
     *
     * @remarks **null** if the guest made the change themselves.
     */
    moderator_user_name: string|null;
    /**
     * The login of the user who made the change.
     *
     * @remarks **null** if the guest made the change themselves.
     */
    moderator_user_login: string|null;
    /**
     * The ID of the slot, as numbered in the layout of the channel in `broadcaster_user_id`: **0** is that
     * broadcaster's own slot, the other slots are numbered consecutively from **1**, and **SCREENSHARE** is the
     * screen-share slot.
     *
     * @remarks The same slot can have different IDs in notifications for different channels.
     * **null** if the guest doesn't have a slot, as in **invited** and **removed** notifications.
     * A slot is reserved as soon as a guest accepts an invitation, so **accepted** notifications may include a slot ID.
     */
    slot_id: string|null;
    /**
     * The current state of the user after the update has taken place.
     *
     * @remarks **null** if the slot is now empty.
     */
    state: ChannelGuestStarGuestUpdateState|null;
    /**
     * Flag that signals whether the host is allowing the slot's video to be seen by participants within the session.
     *
     * @remarks **null** if the guest is not slotted.
     */
    host_video_enabled: boolean|null;
    /**
     * Flag that signals whether the host is allowing the slot's audio to be heard by participants within the session.
     *
     * @remarks **null** if the guest is not slotted.
     */
    host_audio_enabled: boolean|null;
    /**
     * Value from 0 to 200 that represents the slot's audio level as heard by participants within the session.
     *
     * @remarks The default is **100**.
     * Is **null** if the guest is not slotted.
     */
    host_volume: number|null;
}
