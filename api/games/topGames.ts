import type {RESTPaginatedResponseBody, RESTPaginationQueryParams} from "../common";
import type {APIGame} from "./common";

/**
 * The query parameters for the *Get Top Games* endpoint.
 *
 * @remarks Gets information about all broadcasts on Twitch.
 *
 * @see https://dev.twitch.tv/docs/api/reference/games#get-top-games
 */
export interface RESTGetTopGamesQueryParams extends RESTPaginationQueryParams {}

/**
 * The list of categories and games.
 *
 * @remarks The list is sorted by the number of viewers, with the most popular first.
 * A page may contain fewer than *first* items even if more pages remain.
 *
 * @see https://dev.twitch.tv/docs/api/reference/games#get-top-games
 */
export interface RESTGetTopGamesResponseBody extends RESTPaginatedResponseBody<APIGame> {}
