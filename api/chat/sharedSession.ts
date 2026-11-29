import type {RESTResponseBody} from "../common";

/**
 * A participant in the shared chat session.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-shared-chat-session
 */
export interface APISharedChatSessionParticipant {
    /**
     * The User ID of the participant channel.
     */
    broadcaster_id: string;
}

/**
 * Information about an active shared chat session.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-shared-chat-session
 */
export interface APISharedChatSession {
    /**
     * The unique identifier for the shared chat session.
     */
    session_id: string;
    /**
     * The User ID of the host channel.
     */
    host_broadcaster_id: string;
    /**
     * The list of participants in the session.
     */
    participants: APISharedChatSessionParticipant[];
    /**
     * The UTC date and time (in RFC3339 format) for when the session was created.
     */
    created_at: string;
    /**
     * The UTC date and time (in RFC3339 format) for when the session was last updated.
     */
    updated_at: string;
}

/**
 * The query parameters for the *Get Shared Chat Session* endpoint.
 *
 * @remarks Retrieves the active shared chat session for a channel.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-shared-chat-session
 */
export interface RESTGetSharedChatSessionQueryParams {
    /**
     * The User ID of the channel broadcaster.
     */
    broadcaster_id: string;
}

/**
 * The response body of the *Get Shared Chat Session* endpoint.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-shared-chat-session
 */
export interface RESTGetSharedChatSessionResponseBody extends RESTResponseBody<APISharedChatSession> {}
