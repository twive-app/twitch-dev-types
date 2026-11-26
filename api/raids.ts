import type {RESTResponseBody} from "./common";

/**
 * Object with information about the pending raid.
 *
 * @see https://dev.twitch.tv/docs/api/reference/raids#start-a-raid
 */
export interface APIStartedRaid {
    /**
     * The UTC date and time, in RFC3339 format, of when the raid was requested.
     */
    created_at: string;
    /**
     * A Boolean value that indicates whether the channel being raided contains mature content.
     *
     * @deprecated This field is deprecated and returns only **false**.
     */
    is_mature: boolean;
}

/**
 * The query parameters for the *Start a raid* endpoint.
 *
 * @remarks Raid another channel by sending the broadcaster's viewers to the targeted channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/raids#start-a-raid
 */
export interface RESTPostRaidQueryParams {
    /**
     * The ID of the broadcaster that's sending the raiding party.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    from_broadcaster_id: string;
    /**
     * The ID of the broadcaster to raid.
     */
    to_broadcaster_id: string;
}

/**
 * A list that contains a single object with information about the pending raid.
 *
 * @see https://dev.twitch.tv/docs/api/reference/raids#start-a-raid
 */
export interface RESTPostRaidResponseBody extends RESTResponseBody<APIStartedRaid> {}

/**
 * The query parameters for the *Cancel a raid* endpoint.
 *
 * @remarks Cancel a pending raid.
 *
 * @see https://dev.twitch.tv/docs/api/reference/raids#cancel-a-raid
 */
export interface RESTDeleteRaidQueryParams {
    /**
     * The ID of the broadcaster that initiated the raid.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
}
