/**
 * Object containing whisper information.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-whisper-message
 */
export interface WhisperMessage {
    /**
     * The body of the whisper message.
     */
    text: string;
}

/**
 * The `user.whisper.message` subscription type sends a notification when a user receives a whisper.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/user#user-whisper-message
 */
export interface WhisperReceivedEvent {
    /**
     * The ID of the user sending the message.
     */
    from_user_id: string;
    /**
     * The name of the user sending the message.
     */
    from_user_name: string;
    /**
     * The login of the user sending the message.
     */
    from_user_login: string;
    /**
     * The ID of the user receiving the message.
     */
    to_user_id: string;
    /**
     * The name of the user receiving the message.
     */
    to_user_name: string;
    /**
     * The login of the user receiving the message.
     */
    to_user_login: string;
    /**
     * The whisper ID.
     */
    whisper_id: string;
    /**
     * Object containing whisper information.
     */
    whisper: WhisperMessage;
}
