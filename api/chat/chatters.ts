import type {RESTPaginatedResponseBody, APIPartialUser, RESTPaginationQueryParams} from "../common";

/**
 * The query parameters for the *Get Chatters* endpoint.
 *
 * @remarks Gets the list of users that are connected to the broadcaster's chat session. You can check the roles of up
 * to 100 users.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-chatters
 */
export interface RESTGetChattersQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster whose list of chatters you want to get.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or one of the broadcaster's moderators.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * The list of users that are connected to the broadcaster's chat room.
 *
 * @remarks The list is empty if no users are connected to the chat room.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-chatters
 */
export interface RESTGetChattersResponseBody extends RESTPaginatedResponseBody<APIPartialUser> {
    /**
     * The total number of users that are connected to the broadcaster’s chat room.
     *
     * @remarks As you page through the list, the number of users may change as users join and leave the chat room.
     */
    total: number;
}
