import type {RESTPaginatedResponseBody, RESTResponseBody, RESTPaginationQueryParams} from "./common";

/**
 * The poll's status.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
 */
export enum APIPollStatus {
    /**
     * The poll is running.
     */
    Active = "ACTIVE",
    /**
     * The poll ended on schedule (see the `duration` field).
     */
    Completed = "COMPLETED",
    /**
     * The poll was terminated before its scheduled end.
     */
    Terminated = "TERMINATED",
    /**
     * The poll has been archived and is no longer visible on the channel.
     */
    Archived = "ARCHIVED",
    /**
     * The poll was deleted.
     */
    Moderated = "MODERATED",
    /**
     * Something went wrong while determining the state.
     */
    Invalid = "INVALID"
}

/**
 * A choice that viewers can choose from.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
 */
export interface APIPollChoice {
    /**
     * An ID that identifies this choice.
     */
    id: string;
    /**
     * The choice's title.
     *
     * @remarks The title may contain a maximum of 25 characters.
     */
    title: string;
    /**
     * The total number of votes cast for this choice.
     */
    votes: number;
    /**
     * The number of votes cast using Channel Points.
     */
    channel_points_votes: number;
}

/**
 * An item in the list of polls.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
 */
export interface APIPoll {
    /**
     * An ID that identifies the poll.
     */
    id: string;
    /**
     * An ID that identifies the broadcaster that created the poll.
     */
    broadcaster_id: string;
    /**
     * The broadcaster's display name.
     */
    broadcaster_name: string;
    /**
     * The broadcaster's login name.
     */
    broadcaster_login: string;
    /**
     * The question that viewers are voting on. For example, *What game should I play next?*
     *
     * @remarks The title may contain a maximum of 60 characters.
     */
    title: string;
    /**
     * A list of choices that viewers can choose from.
     *
     * @remarks The list will contain a minimum of two choices and up to a maximum of five choices.
     */
    choices: APIPollChoice[];
    /**
     * A Boolean value that indicates whether viewers may cast additional votes using Channel Points.
     *
     * @remarks For information about Channel Points, see {@link https://help.twitch.tv/s/article/channel-points-guide
     * Channel Points Guide}.
     */
    channel_points_voting_enabled: boolean;
    /**
     * The number of points the viewer must spend to cast one additional vote.
     */
    channel_points_per_vote: number;
    /**
     * The poll's status.
     */
    status: APIPollStatus;
    /**
     * The length of time (in seconds) that the poll will run for.
     */
    duration: number;
    /**
     * The UTC date and time (in RFC3339 format) of when the poll began.
     */
    started_at: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the poll ended.
     *
     * @remarks If `status` is ACTIVE, the object doesn't include this field.
     */
    ended_at?: string;
}

/**
 * The query parameters for the *Get Polls* endpoint.
 *
 * @remarks Gets a list of polls that the broadcaster created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
 */
export interface RESTGetPollsQueryParams extends RESTPaginationQueryParams {
    /**
     * The ID of the broadcaster that created the polls.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
    /**
     * A list of IDs that identify the polls to return.
     *
     * @remarks To specify more than one ID, include this parameter for each poll you want to get.
     * For example, `id=1234&id=5678`.
     * You may specify a maximum of 20 IDs.
     * Specify this parameter only if you want to filter the list that the request returns.
     * The endpoint ignores duplicate IDs and those not owned by this broadcaster.
     */
    id?: string;
}

/**
 * A list of polls.
 *
 * @remarks The polls are returned in descending order of start time unless you specify IDs in the request, in which
 * case they're returned in the same order as you passed them in the request.
 * The list is empty if the broadcaster hasn't created polls.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
 */
export interface RESTGetPollsResponseBody extends RESTPaginatedResponseBody<APIPoll> {}

/**
 * A choice that viewers may choose from.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#create-poll
 */
export interface RESTPostPollChoiceRequestBodyParam {
    /**
     * One of the choices the viewer may select.
     *
     * @remarks The choice may contain a maximum of 25 characters.
     */
    title: string;
}

/**
 * The request body for the *Create Poll* endpoint.
 *
 * @remarks Creates a poll that viewers in the broadcaster's channel can vote on.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#create-poll
 */
export interface RESTPostPollRequestBody {
    /**
     * The ID of the broadcaster that's running the poll.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
    /**
     * The question that viewers will vote on.
     *
     * @remarks For example, *What game should I play next?* The question may contain a maximum of 60 characters.
     */
    title: string;
    /**
     * A list of choices that viewers may choose from.
     *
     * @remarks The list must contain a minimum of 2 choices and up to a maximum of 5 choices.
     */
    choices: RESTPostPollChoiceRequestBodyParam[];
    /**
     * The length of time (in seconds) that the poll will run for.
     *
     * @remarks The minimum is 15 seconds and the maximum is 1800 seconds (30 minutes).
     */
    duration: number;
    /**
     * A Boolean value that indicates whether viewers may cast additional votes using Channel Points.
     *
     * @remarks If **true**, the viewer may cast more than one vote but each additional vote costs the number of Channel
     * Points specified in *channel_points_per_vote*.
     * The default is **false** (viewers may cast only one vote).
     * For information about Channel Points, see {@link https://help.twitch.tv/s/article/channel-points-guide Channel
     * Points Guide}.
     */
    channel_points_voting_enabled?: boolean;
    /**
     * The number of points that the viewer must spend to cast one additional vote.
     *
     * @remarks The minimum is 1 and the maximum is 1000000.
     * Set only if *channel_points_voting_enabled* is **true**.
     */
    channel_points_per_vote?: number;
}

/**
 * A list that contains the single poll that you created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#create-poll
 */
export interface RESTPostPollResponseBody extends RESTResponseBody<APIPoll> {}

/**
 * The status to set the poll to.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#end-poll
 */
export enum RESTPatchPollStatusRequestBodyParam {
    /**
     * Ends the poll before the poll is scheduled to end. The poll remains publicly visible.
     */
    Terminated = "TERMINATED",
    /**
     * Ends the poll before the poll is scheduled to end, and then archives it so it's no longer publicly visible.
     */
    Archived = "ARCHIVED",
}

/**
 * The request body for the *End Poll* endpoint.
 *
 * @remarks Ends an active poll.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#end-poll
 */
export interface RESTPatchPollRequestBody {
    /**
     * The ID of the broadcaster that's running the poll.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    broadcaster_id: string;
    /**
     * The ID of the poll to update.
     */
    id: string;
    /**
     * The status to set the poll to.
     */
    status: RESTPatchPollStatusRequestBodyParam;
}

/**
 * A list that contains the poll that you ended.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls#end-poll
 */
export interface RESTPatchPollResponseBody extends RESTResponseBody<APIPoll> {}
