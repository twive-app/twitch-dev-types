import type {RESTResponseBody} from "../common";
import type {APIGame} from "./common";

/**
 * The query parameters for the *Get Games* endpoint.
 *
 * @remarks Gets information about specified categories or games.
 *
 * @see https://dev.twitch.tv/docs/api/reference/games#get-games
 */
export interface RESTGetGamesQueryParams {
    /**
     * The ID of the category or game to get.
     *
     * @remarks Include this parameter for each category or game you want to get.
     * For example, `&id=1234&id=5678`.
     * You may specify a maximum of 100 IDs.
     * The endpoint ignores duplicate and invalid IDs or IDs that weren't found.
     */
    id?: string;
    /**
     * The name of the category or game to get.
     *
     * @remarks The name must exactly match the category's or game's title.
     * Include this parameter for each category or game you want to get.
     * For example, `&name=foo&name=bar`.
     * You may specify a maximum of 100 names.
     * The endpoint ignores duplicate names and names that weren't found.
     */
    name?: string;
    /**
     * The {@link https://www.igdb.com/ IGDB}
     *
     * @remarks ID of the game to get.
     * Include this parameter for each game you want to get.
     * For example, `&igdb_id=1234&igdb_id=5678`.
     * You may specify a maximum of 100 IDs.
     * The endpoint ignores duplicate and invalid IDs or IDs that weren't found.
     */
    igdb_id?: string;
}

/**
 * The list of categories and games.
 *
 * @remarks The list is empty if the specified categories and games weren't found.
 *
 * @see https://dev.twitch.tv/docs/api/reference/games#get-games
 */
export interface RESTGetGamesResponseBody extends RESTResponseBody<APIGame> {}
