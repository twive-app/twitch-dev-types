import type {RESTResponseBody} from "../common";

/**
 * The tier level.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export type APICheermotesTierLevel = "1"|"100"|"500"|"1000"|"5000"|"10000"|"100000";

/**
 * The type of Cheermote.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export enum APICheermotesType {
    /**
     * A Twitch-defined Cheermote that is shown in the Bits card.
     */
    GlobalFirstParty = "global_first_party",
    /**
     * A Twitch-defined Cheermote that is not shown in the Bits card.
     */
    GlobalThirdParty = "global_third_party",
    /**
     * A broadcaster-defined Cheermote.
     */
    ChannelCustom = "channel_custom",
    /**
     * Do not use; for internal use only.
     */
    DisplayOnly = "display_only",
    /**
     * A sponsor-defined Cheermote.
     *
     * @remarks When used, the sponsor adds additional Bits to the amount that the user cheered.
     * For example, if the user cheered Terminator100, the broadcaster might receive 110 Bits,
     * which includes the sponsor's 10 Bits contribution.
     */
    Sponsored = "sponsored",
}

/**
 * The animated GIF image set, keyed by size.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export interface APICheermoteTierImageSize {
    /**
     * The URL of the 1x image.
     */
    "1": string;
    /**
     * The URL of the 1.5x image.
     */
    "1.5": string;
    /**
     * The URL of the 2x image.
     */
    "2": string;
    /**
     * The URL of the 3x image.
     */
    "3": string;
    /**
     * The URL of the 4x image.
     */
    "4": string;
}

/**
 * The image sets to use on a dark background.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export interface APICheermoteTierImageFormat {
    /**
     * The animated GIF image set, keyed by size.
     */
    animated: APICheermoteTierImageSize;
    /**
     * The static PNG image set, keyed by size.
     */
    static: APICheermoteTierImageSize;
}

/**
 * The animated and static image sets for the Cheermote, keyed by theme, then format, then size.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export interface APICheermoteTierImageDictionary {
    /**
     * The image sets to use on a dark background.
     */
    dark: APICheermoteTierImageFormat;
    /**
     * The image sets to use on a light background.
     */
    light: APICheermoteTierImageFormat;
}

/**
 * A tier level that the Cheermote supports.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export interface APICheermoteTier {
    /**
     * The minimum number of Bits that you must cheer at this tier level.
     *
     * @remarks The maximum number of Bits that you can cheer at this level is determined by the required minimum Bits
     * of the next tier level minus 1.
     * For example, if `min_bits is` 1 and `min_bits` for the next tier is 100, the Bits range for this tier level is
     * 1 through 99.
     * The minimum Bits value of the last tier is the maximum number of Bits you can cheer using this Cheermote.
     * For example, 10000.
     */
    min_bits: number;
    /**
     * The tier level.
     */
    id: APICheermotesTierLevel;
    /**
     * The hex code of the color associated with this tier level (for example, #979797).
     */
    color: string;
    /**
     * The animated and static image sets for the Cheermote, keyed by theme, then format, then size.
     */
    images: APICheermoteTierImageDictionary;
    /**
     * A Boolean value that determines whether users can cheer at this tier level.
     */
    can_cheer: boolean;
    /**
     * A Boolean value that determines whether this tier level is shown in the Bits card.
     *
     * @remarks Is **true** if this tier level is shown in the Bits card.
     */
    show_in_bits_card: boolean;
}

/**
 * An item in the list of Cheermotes.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export interface APICheermote {
    /**
     * The name portion of the Cheermote string that you use in chat to cheer Bits.
     *
     * @remarks The full Cheermote string is the concatenation of {prefix} + {number of Bits}.
     * For example, if the prefix is “Cheer” and you want to cheer 100 Bits, the full Cheermote string is Cheer100.
     * When the Cheermote string is entered in chat, Twitch converts it to the image associated
     * with the Bits tier that was cheered.
     */
    prefix: string;
    /**
     * A list of tier levels that the Cheermote supports.
     *
     * @remarks Each tier identifies the range of Bits that you can cheer at that tier level and an image that
     * graphically identifies the tier level.
     */
    tiers: APICheermoteTier[];
    /**
     * The type of Cheermote.
     */
    type: APICheermotesType;
    /**
     * The order that the Cheermotes are shown in the Bits card.
     *
     * @remarks The numbers may not be consecutive.
     * For example, the numbers may jump from 1 to 7 to 13.
     * The order numbers are unique within a Cheermote type (for example, global_first_party) but may not be unique
     * amongst all Cheermotes in the response.
     */
    order: number;
    /**
     * The date and time, in RFC3339 format, when this Cheermote was last updated.
     */
    last_updated: string;
    /**
     * A Boolean value that indicates whether this Cheermote provides a charitable contribution match during charity
     * campaigns.
     */
    is_charitable: boolean;
}

/**
 * The query parameters for the *Get Cheermotes* endpoint.
 *
 * @remarks Gets a list of Cheermotes that users can use to cheer Bits in any Bits-enabled channel's chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export interface RESTGetCheermotesQueryParams {
    /**
     * The ID of the broadcaster whose custom Cheermotes you want to get.
     *
     * @remarks Specify the broadcaster's ID if you want to include the broadcaster's Cheermotes in the response
     * (not all broadcasters upload Cheermotes).
     * If not specified, the response contains only global Cheermotes.
     * If the broadcaster uploaded Cheermotes, the `type` field in the response is set to **channel_custom**.
     */
    broadcaster_id?: string;
}

/**
 * The list of Cheermotes.
 *
 * @remarks The list is in ascending order by the `order` field's value.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
 */
export interface RESTGetCheermotesResponseBody extends RESTResponseBody<APICheermote> {}
