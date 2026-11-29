import type {RESTResponseBody} from "../common";

/**
 * An item in the list of information about the client's conduits.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduits
 */
export interface APIConduit {
    /**
     * The unique identifier for the conduit.
     */
    id: string;
    /**
     * Number of shards associated with this conduit.
     */
    shard_count: number;
}

/**
 * List of information about the client's conduits.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduits
 */
export interface RESTGetConduitsResponseBody extends RESTResponseBody<APIConduit> {}

/**
 * The request body for the *Create Conduits* endpoint.
 *
 * @remarks Creates a new conduit.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#create-conduits
 */
export interface RESTPostConduitsRequestBody {
    /**
     * The number of shards to create for this conduit.
     *
     * @remarks The minimum is 1 and the maximum is 20,000.
     */
    shard_count: number;
}

/**
 * A list that contains the conduit that you created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#create-conduits
 */
export interface RESTPostConduitsResponseBody extends RESTResponseBody<APIConduit> {}

/**
 * The request body for the *Update Conduits* endpoint.
 *
 * @remarks Updates a conduit's shard count.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduits
 */
export interface RESTPatchConduitsRequestBody {
    /**
     * Conduit ID.
     */
    id: string;
    /**
     * The new number of shards for this conduit.
     *
     * @remarks The minimum is 1 and the maximum is 20,000.
     */
    shard_count: number;
}

/**
 * A list that contains the updated conduit.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduits
 */
export interface RESTPatchConduitsResponseBody extends RESTResponseBody<APIConduit> {}

/**
 * The query parameters for the *Delete Conduit* endpoint.
 *
 * @remarks Deletes a specified conduit.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits#delete-conduit
 */
export interface RESTDeleteConduitsQueryParams {
    /**
     * Conduit ID.
     */
    id: string;
}
