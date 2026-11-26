import type {RESTResponseBody} from "../common";
import type {APIBaseTeam} from "./common";

/**
 * An item in the list of teams that the broadcaster is a member of.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams#get-channel-teams
 */
export interface APIChannelTeam extends APIBaseTeam {
    /**
     * An ID that identifies the broadcaster.
     */
    broadcaster_id: string;
    /**
     * The broadcaster’s login name.
     */
    broadcaster_login: string;
    /**
     * The broadcaster’s display name.
     */
    broadcaster_name: string;

}

/**
 * The query parameters for the *Get Channel Teams* endpoint.
 *
 * @remarks Gets the list of Twitch teams that the broadcaster is a member of.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams#get-channel-teams
 */
export interface RESTGetChannelTeamsQueryParams {
    /**
     * The ID of the broadcaster whose teams you want to get.
     */
    broadcaster_id: string;
}

/**
 * The list of teams that the broadcaster is a member of.
 *
 * @remarks Returns an empty array if the broadcaster is not a member of a team.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams#get-channel-teams
 */
export interface RESTGetChannelTeamsResponseBody extends RESTResponseBody<APIChannelTeam> {}
