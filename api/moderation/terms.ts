import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of blocked terms.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-blocked-terms
 */
export interface APIBlockedTerm {
    /**
     * The broadcaster that owns the list of blocked terms.
     */
    broadcaster_id: string;
    /**
     * The moderator that blocked the word or phrase from being used in the broadcaster’s chat room.
     */
    moderator_id: string;
    /**
     * An ID that identifies this blocked term.
     */
    id: string;
    /**
     * The blocked word or phrase.
     */
    text: string;
    /**
     * The UTC date and time (in RFC3339 format) that the term was blocked.
     */
    created_at: string;
    /**
     * The UTC date and time (in RFC3339 format) that the term was updated.
     *
     * @remarks When the term is added, this timestamp is the same as `created_at`.
     * The timestamp changes as AutoMod continues to deny the term.
     */
    updated_at: string;
    /**
     * The UTC date and time (in RFC3339 format) that the blocked term is set to expire.
     *
     * @remarks After the block expires, users may use the term in the broadcaster’s chat room.
     * This field is **null** if the term was added manually or was permanently blocked by AutoMod.
     */
    expires_at: string|null;
}

/**
 * The query parameters for the *Get Blocked Terms* endpoint.
 *
 * @remarks Gets the broadcaster's list of non-private, blocked words or phrases.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-blocked-terms
 */
export interface RESTGetBlockedTermsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster whose blocked terms you're getting.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * The list of blocked terms.
 *
 * @remarks The list is in descending order of when they were created (see the `created_at` timestamp).
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-blocked-terms
 */
export interface RESTGetBlockedTermsResponseBody extends RESTPaginatedResponseBody<APIBlockedTerm> {}

/**
 * The query parameters for the *Add Blocked Term* endpoint.
 *
 * @remarks Adds a word or phrase to the broadcaster's list of blocked terms.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-blocked-term
 */
export interface RESTPostBlockedTermQueryParams {
    /**
     * The ID of the broadcaster that owns the list of blocked terms.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * The request body for the *Add Blocked Term* endpoint.
 *
 * @remarks Adds a word or phrase to the broadcaster's list of blocked terms.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-blocked-term
 */
export interface RESTPostBlockedTermRequestBody {
    /**
     * The word or phrase to block from being used in the broadcaster's chat room.
     *
     * @remarks The term may contain up to a maximum of 500 characters.
     * Not counting spaces and wildcard characters, the term must contain a minimum of 2 characters, or 3 characters if
     * it includes a wildcard character.
     * Terms may include a wildcard character (`*`).
     * The wildcard character must appear at the beginning or end of a word or set of characters.
     * For example, `*foo` or `foo*`.
     * If the blocked term already exists, the response contains the existing blocked term.
     */
    text: string;
}

/**
 * A list that contains the single blocked term that the broadcaster added.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#add-blocked-term
 */
export interface RESTPostBlockedTermResponseBody extends RESTResponseBody<APIBlockedTerm> {}

/**
 * The query parameters for the *Remove Blocked Term* endpoint.
 *
 * @remarks Removes the word or phrase from the broadcaster's list of blocked terms.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-blocked-term
 */
export interface RESTDeleteBlockedTermQueryParams {
    /**
     * The ID of the broadcaster that owns the list of blocked terms.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
    /**
     * The ID of the blocked term to remove from the broadcaster's list of blocked terms.
     */
    id: string;
}
