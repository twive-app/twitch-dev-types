import type {EventBroadcaster, EventUser} from "../common";

/**
 * The type of reward.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
 */
export enum ChannelPointsAutomaticRewardRedemptionType {
    /**
     * Send a message in subscriber-only mode.
     */
    SingleMessageBypassSubMode = "single_message_bypass_sub_mode",
    /**
     * Highlight a message.
     */
    SendHighlightedMessage = "send_highlighted_message",
    /**
     * Unlock a random subscriber emote.
     */
    RandomSubEmoteUnlock = "random_sub_emote_unlock",
    /**
     * Unlock a chosen subscriber emote.
     */
    ChosenSubEmoteUnlock = "chosen_sub_emote_unlock",
    /**
     * Unlock a chosen modified subscriber emote.
     */
    ChosenModifiedSubEmoteUnlock = "chosen_modified_sub_emote_unlock",
    /**
     * A built-in Power-up that the viewer redeemed with Bits.
     */
    MessageEffect = "message_effect",
    /**
     * A built-in Power-up that the viewer redeemed with Bits.
     */
    GigantifyAnEmote = "gigantify_an_emote",
    /**
     * A built-in Power-up that the viewer redeemed with Bits.
     */
    Celebration = "celebration",
}

/**
 * The emote that the viewer unlocked.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
 */
export interface ChannelPointsAutomaticRewardRedemptionEmote {
    /**
     * The emote ID.
     */
    id: string;
    /**
     * The human-readable emote token.
     */
    name: string;
}

/**
 * An object that contains the reward information.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
 */
export interface ChannelPointsAutomaticRewardRedemption {
    /**
     * The type of reward.
     */
    type: ChannelPointsAutomaticRewardRedemptionType;
    /**
     * The reward's cost in Channel Points.
     *
     * @remarks For the Power-ups that viewers redeem with Bits (**message_effect**, **gigantify_an_emote** and
     * **celebration**), `cost` is **0**.
     */
    cost: number;
    /**
     * The emote that the viewer unlocked.
     *
     * @remarks Set only for **random_sub_emote_unlock** redemptions; **null** for every other reward type, including
     * **chosen_sub_emote_unlock** and **chosen_modified_sub_emote_unlock**.
     * To get the emote for chosen unlocks, use version 2.
     */
    unlocked_emote: ChannelPointsAutomaticRewardRedemptionEmote|null;
}

/**
 * The emote ID and the start and end positions where the emote appears in the text.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
 */
export interface ChannelPointsAutomaticRewardRedemptionMessageEmote {
    /**
     * The emote ID.
     */
    id: string;
    /**
     * The zero-based UTF-8 byte offset in `text` where the emote starts.
     */
    begin: number;
    /**
     * The zero-based UTF-8 byte offset in `text` of the emote's last byte.
     *
     * @remarks The range is inclusive; for example, in **Hello world!
     * VoHiYo** the emote **VoHiYo** has `begin` **13** and `end` **18**.
     */
    end: number;
}

/**
 * An object that contains the user message and emote information needed to recreate the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
 */
export interface ChannelPointsAutomaticRewardRedemptionMessage {
    /**
     * The text of the chat message that the redemption posted.
     *
     * @remarks Is an empty string if the redemption didn't post a chat message, such as an emote unlock or a
     * celebration, or a message that AutoMod held for review.
     * For **gigantify_an_emote**, the text ends with the code of the gigantified emote.
     */
    text: string;
    /**
     * An array that includes the emote ID and start and end positions for where the emote appears in the text.
     *
     * @remarks Is **null** if the message contains no emotes or the redemption didn't post a chat message.
     */
    emotes: ChannelPointsAutomaticRewardRedemptionMessageEmote[]|null;
}

/**
 * The `channel.channel_points_automatic_reward_redemption.add` subscription type sends a notification when a viewer
 * redeems an automatic channel points reward on the specified channel.
 *
 * @remarks This version also sends a notification when a viewer redeems one of the built-in Power-ups with Bits.
 * Those notifications have a `reward.type` of **message_effect**, **gigantify_an_emote** or **celebration**.
 * Custom Power-ups don't trigger this subscription type; for those, use `channel.custom_power_up_redemption.add`.
 * Version 2 doesn't send notifications for Power-ups.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add
 */
export interface ChannelPointsAutomaticRewardRedemptionAddEvent extends EventBroadcaster, EventUser {
    /**
     * The ID of the Redemption.
     */
    id: string;
    /**
     * An object that contains the reward information.
     */
    reward: ChannelPointsAutomaticRewardRedemption;
    /**
     * An object that contains the user message and emote information needed to recreate the message.
     *
     * @remarks The object is always present.
     */
    message: ChannelPointsAutomaticRewardRedemptionMessage;
    /**
     * The message that the viewer entered when redeeming the reward.
     *
     * @remarks Is **null** if the viewer didn't enter a message.
     * For **gigantify_an_emote**, this doesn't include the code of the gigantified emote, which `message.text` does
     * include.
     */
    user_input: string|null;
    /**
     * The UTC date and time (in RFC3339 format) of when the reward was redeemed.
     */
    redeemed_at: string;
}

/**
 * The type of reward.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add-v2
 */
export enum ChannelPointsAutomaticRewardRedemptionTypeV2 {
    /**
     * Send a message in subscriber-only mode.
     */
    SingleMessageBypassSubMode = "single_message_bypass_sub_mode",
    /**
     * Highlight a message.
     */
    SendHighlightedMessage = "send_highlighted_message",
    /**
     * Unlock a random subscriber emote.
     */
    RandomSubEmoteUnlock = "random_sub_emote_unlock",
    /**
     * Unlock a chosen subscriber emote.
     */
    ChosenSubEmoteUnlock = "chosen_sub_emote_unlock",
    /**
     * Unlock a chosen modified subscriber emote.
     */
    ChosenModifiedSubEmoteUnlock = "chosen_modified_sub_emote_unlock",
}

/**
 * An object that contains the reward information.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add-v2
 */
export interface ChannelPointsAutomaticRewardRedemptionV2 {
    /**
     * The type of reward.
     */
    type: ChannelPointsAutomaticRewardRedemptionTypeV2;
    /**
     * The reward's cost in Channel Points.
     *
     * @remarks When broadcasters redeem a reward on their own channel, no points are used, but this field still
     * contains the reward's cost.
     */
    channel_points: number;
    /**
     * Emote associated with the reward.
     */
    emote: ChannelPointsAutomaticRewardRedemptionEmote|null;
}

/**
 * The type of message fragment.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add-v2
 */
export enum ChannelPointsAutomaticRewardRedemptionMessageFragmentType {
    /**
     * The fragment is plain text.
     */
    Text = "text",
    /**
     * The fragment is an emote.
     */
    Emote = "emote"
}

/**
 * A fragment of the chat message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add-v2
 */
export interface ChannelPointsAutomaticRewardRedemptionMessageFragment {
    /**
     * The message text in fragment.
     */
    text: string;
    /**
     * The type of message fragment.
     */
    type: ChannelPointsAutomaticRewardRedemptionMessageFragmentType;
    /**
     * The metadata pertaining to the emote.
     */
    emote: Omit<ChannelPointsAutomaticRewardRedemptionEmote, "name">|null;
}

/**
 * An object that contains the user message and emote information needed to recreate the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add-v2
 */
export interface ChannelPointsAutomaticRewardRedemptionMessageV2 {
    /**
     * The chat message in plain text.
     */
    text: string;
    /**
     * The ordered list of chat message fragments.
     */
    fragments: ChannelPointsAutomaticRewardRedemptionMessageFragment[];
}

/**
 * The `channel.channel_points_automatic_reward_redemption.add` subscription type sends a notification when a viewer has
 * redeemed an automatic channel points reward on the specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/channel-points#channel-channel-points-automatic-reward-redemption-add-v2
 */
export interface ChannelPointsAutomaticRewardRedemptionAddEventV2 extends EventBroadcaster, EventUser {
    /**
     * The ID of the Redemption.
     */
    id: string;
    /**
     * An object that contains the reward information.
     */
    reward: ChannelPointsAutomaticRewardRedemptionV2;
    /**
     * An object that contains the user message and emote information needed to recreate the message.
     *
     * @remarks Is **null** for the emote unlock rewards (**random_sub_emote_unlock**, **chosen_sub_emote_unlock** and
     * **chosen_modified_sub_emote_unlock**), and when AutoMod holds the viewer's message for review.
     */
    message: ChannelPointsAutomaticRewardRedemptionMessageV2|null;
    /**
     * The UTC date and time (in RFC3339 format) of when the reward was redeemed.
     */
    redeemed_at: string;
}
