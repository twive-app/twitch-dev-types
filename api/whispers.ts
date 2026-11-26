/**
 * The query parameters for the *Send Whisper* endpoint.
 *
 * @remarks Sends a whisper message to the specified user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/whispers#send-whisper
 */
export interface RESTPostWhisperQueryParams {
    /**
     * The ID of the user sending the whisper.
     *
     * @remarks This user must have a verified phone number.
     * This ID must match the user ID in the user access token.
     */
    from_user_id: string;
    /**
     * The ID of the user to receive the whisper.
     */
    to_user_id: string;
}

/**
 * The request body for the *Send Whisper* endpoint.
 *
 * @remarks Sends a whisper message to the specified user.
 *
 * @see https://dev.twitch.tv/docs/api/reference/whispers#send-whisper
 */
export interface RESTPostWhisperRequestBody {
    /**
     * The whisper message to send.
     *
     * @remarks The message must not be empty.
     * The maximum message length is 500 characters if the user you're sending the message to hasn't whispered you
     * before, and 10,000 characters if the user you're sending the message to has whispered you before.
     * Messages that exceed the maximum length are truncated.
     */
    message: string;
}
