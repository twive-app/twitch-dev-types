import type {APIPartialUser, RESTResponseBody} from "../common";
import type {APIBaseTeam} from "./common";

/**
 * Team that you requested.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams#get-teams
 */
export interface APITeam extends APIBaseTeam {
    /**
     * The list of team members.
     */
    users: APIPartialUser[];
}

/**
 * The query parameters for the *Get Teams* endpoint.
 *
 * @remarks Gets information about the specified Twitch team.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams#get-teams
 */
export interface RESTGetTeamsQueryParams {
    /**
     * The name of the team to get.
     *
     * @remarks This parameter and the *id* parameter are mutually exclusive; you must specify the team's name or ID but
     * not both.
     */
    name?: string;
    /**
     * The ID of the team to get.
     *
     * @remarks This parameter and the *name* parameter are mutually exclusive; you must specify the team's name or ID
     * but not both.
     */
    id?: string;
}

/**
 * A list that contains the single team that you requested.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams#get-teams
 */
export interface RESTGetTeamsResponseBody extends RESTResponseBody<APITeam> {}
