import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";

/**
 * An item in the list of games or categories that match the query.
 *
 * @see https://dev.twitch.tv/docs/api/reference/search#search-categories
 */
export interface APICategory {
    /**
     * A URL to an image of the game’s box art or streaming category.
     */
    box_art_url: string;
    /**
     * The name of the game or category.
     */
    name: string;
    /**
     * An ID that uniquely identifies the game or category.
     */
    id: string;
}

/**
 * The query parameters for the *Search Categories* endpoint.
 *
 * @remarks Gets the games or categories that match the specified query.
 *
 * @see https://dev.twitch.tv/docs/api/reference/search#search-categories
 */
export interface RESTGetCategoriesQueryParams extends RESTPaginationQueryParams {
    /**
     * The URI-encoded search string.
     *
     * @remarks For example, encode *#archery* as `%23archery` and search strings like *angel of death* as
     * `angel%20of%20death`.
     */
    query: string;
}

/**
 * The list of games or categories that match the query.
 *
 * @remarks The list is empty if there are no matches.
 *
 * @see https://dev.twitch.tv/docs/api/reference/search#search-categories
 */
export interface RESTGetCategoriesResponseBody extends RESTPaginatedResponseBody<APICategory> {}
