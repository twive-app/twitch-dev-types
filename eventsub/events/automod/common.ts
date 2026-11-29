/**
 * Metadata pertaining to the cheermote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
 */
export interface AutomodMessageFragmentCheermote {
    /**
     * The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase.
     *
     * @remarks The full Cheermote string is the concatenation of {prefix} + {number of Bits}.
     * **For example**, if the prefix is "cheer" and you want to cheer 100 Bits, the full Cheermote string is cheer100.
     * When the Cheermote string is entered in chat, Twitch converts it to the image associated with the Bits tier that
     * was cheered.
     */
    prefix: string;
    /**
     * The amount of Bits cheered.
     */
    bits: number;
    /**
     * The minimum number of Bits for the Cheermote tier that the cheer reached.
     *
     * @remarks For example, if a Cheermote's tiers start at 1, 100, 1000, 5000 and 10000 Bits, cheer150 has a `tier` of
     * **100**.
     */
    tier: number;
}

/**
 * Metadata pertaining to the emote.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
 */
export interface AutomodMessageFragmentEmote {
    /**
     * An ID that uniquely identifies this emote.
     */
    id: string;
    /**
     * An ID that identifies the emote set that the emote belongs to.
     */
    emote_set_id: string;
}

/**
 * The type of fragment.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
 */
export enum AutomodMessageFragmentType {
    /**
     * The fragment is plain text.
     */
    Text = "text",
    /**
     * The fragment is an emote.
     */
    Emote = "emote",
    /**
     * The fragment is a Cheermote.
     */
    Cheermote = "cheermote",
}

/**
 * A fragment of the message caught by AutoMod.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
 */
export interface AutomodMessageFragment {
    /**
     * The type of fragment.
     *
     * @remarks Any part of the message that isn't an emote or a Cheermote, such as a mention or a link, is **text**.
     */
    type: AutomodMessageFragmentType;
    /**
     * Message text within a fragment.
     */
    text: string;
    /**
     * Metadata pertaining to the emote.
     */
    emote: AutomodMessageFragmentEmote|null;
    /**
     * Metadata pertaining to the cheermote.
     */
    cheermote: AutomodMessageFragmentCheermote|null;
}

/**
 * The body of the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold
 */
export interface AutomodMessage {
    /**
     * The contents of the message caught by AutoMod.
     */
    text: string;
    /**
     * The message, split into text, emote and Cheermote fragments, in order.
     *
     * @remarks Together, the fragments make up the whole message, not only the parts that caused the hold.
     */
    fragments: AutomodMessageFragment[];
}

/**
 * The bounds of the text that caused the message to be caught.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold-v2
 */
export interface AutomodMessageBoundary {
    /**
     * The position of the first character of the problem text.
     *
     * @remarks Positions start at 0 and count Unicode code points, not bytes or UTF-16 code units.
     */
    start_pos: number;
    /**
     * The position of the last character of the problem text (inclusive).
     *
     * @remarks Positions start at 0 and count Unicode code points, not bytes or UTF-16 code units.
     */
    end_pos: number;
}

/**
 * A blocked term or blocked link found in the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold-v2
 */
export interface AutomodMessageBlockedTermFound {
    /**
     * The id of the blocked term found.
     */
    term_id: string;
    /**
     * The bounds of the text that caused the message to be caught.
     */
    boundary: AutomodMessageBoundary;
    /**
     * The id of the broadcaster that owns the blocked term.
     */
    owner_broadcaster_user_id: string;
    /**
     * The login of the broadcaster that owns the blocked term.
     */
    owner_broadcaster_user_login: string;
    /**
     * The display name of the broadcaster that owns the blocked term.
     */
    owner_broadcaster_user_name: string;
}

/**
 * The details of the blocked terms or blocked links that caught the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold-v2
 */
export interface AutomodMessageBlockedTerm {
    /**
     * The blocked terms and blocked links found in the message, one entry per occurrence.
     *
     * @remarks A term that appears more than once in the message has an entry for each occurrence.
     */
    terms_found: AutomodMessageBlockedTermFound[];
}

/**
 * The reasons why a message was held for review.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold-v2
 */
export enum AutomodMessageReason {
    /**
     * AutoMod caught the message.
     */
    Automod = "automod",
    /**
     * The message contains a blocked link.
     */
    BlockedLink = "blocked_link",
    /**
     * The message contains a blocked term.
     */
    BlockedTerm = "blocked_term",
    /**
     * AutoMod held the message for a reason that isn't listed here.
     */
    Unknown = "unknown",
}

/**
 * The details of the AutoMod check that caught the message.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-message-hold-v2
 */
export interface AutomodMessageAutomod {
    /**
     * The category of the caught message.
     */
    category: string;
    /**
     * The level of severity, from **1** to **4**, where **1** is the most severe.
     *
     * @remarks AutoMod holds a message when its level is at or below the channel's AutoMod level for that category.
     * Is **0** if AutoMod couldn't determine the category.
     */
    level: 0|1|2|3|4;
    /**
     * The bounds of the text that caused the message to be caught.
     */
    boundaries: AutomodMessageBoundary[];
}
