import type {RESTResponseBody} from "../common";

/**
 * An item in the list of messages and whether Twitch would approve them for chat.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#check-automod-status
 */
export interface APIAutomodStatus {
    /**
     * The caller-defined ID passed in the request.
     */
    msg_id: string;
    /**
     * A Boolean value that indicates whether Twitch would approve the message for chat
     * or hold it for moderator review or block it from chat.
     *
     * @remarks Is **true** if Twitch would approve the message; otherwise, **false* if Twitch would hold the message
     * for moderator review or block it from chat.
     */
    is_permitted: boolean;
}

/**
 * The query parameters for the *Check AutoMod Status* endpoint.
 *
 * @remarks Checks whether AutoMod would flag the specified message for review.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#check-automod-status
 */
export interface RESTPostAutomodStatusQueryParams {
    /**
     * The ID of the broadcaster whose AutoMod settings and list of blocked terms are used to check the message.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    broadcaster_id: string;
}

/**
 * A message to check.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#check-automod-status
 */
export interface RESTPostAutomodStatusRequestBodyData {
    /**
     * A caller-defined ID used to correlate this message with the same message in the response.
     *
     * @remarks Use a unique ID for each message; if messages share an ID, only the last of them is checked.
     */
    msg_id: string;
    /**
     * The message to check.
     *
     * @remarks The message may contain a maximum of 500 characters.
     */
    msg_text: string;
}

/**
 * The request body for the *Check AutoMod Status* endpoint.
 *
 * @remarks Checks whether AutoMod would flag the specified message for review.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#check-automod-status
 */
export interface RESTPostAutomodStatusRequestBody {
    /**
     * The list of messages to check.
     *
     * @remarks The list must contain at least one message and may contain up to a maximum of 100 messages.
     */
    data: RESTPostAutomodStatusRequestBodyData[];
}

/**
 * The list of messages and whether Twitch would approve them for chat.
 *
 * @remarks The list is in no particular order.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#check-automod-status
 */
export interface RESTPostAutomodStatusResponseBody extends RESTResponseBody<APIAutomodStatus> {}

/**
 * The action to take for the message.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#manage-held-automod-messages
 */
export enum RESTPostAutomodMessageHeldActionRequestBodyParam {
    /**
     * Allows the message to be posted to the chat room.
     */
    Allow = "ALLOW",
    /**
     * Denies the message, so it isn't posted to the chat room.
     */
    Deny = "DENY",
}

/**
 * The request body for the *Manage Held AutoMod Messages* endpoint.
 *
 * @remarks Allow or deny the message that AutoMod flagged for review.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#manage-held-automod-messages
 */
export interface RESTPostAutomodMessagesHeldRequestBody {
    /**
     * The moderator who is approving or denying the held message.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    user_id: string;
    /**
     * The ID of the message to allow or deny.
     */
    msg_id: string;
    /**
     * The action to take for the message.
     *
     * @remarks The value is case-insensitive.
     */
    action: RESTPostAutomodMessageHeldActionRequestBodyParam;
}

/**
 * An item in the list of AutoMod settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-automod-settings
 */
export interface APIAutomodSettings {
    /**
     * The broadcaster’s ID.
     */
    broadcaster_id: string;
    /**
     * The moderator’s ID.
     */
    moderator_id: string;
    /**
     * The default AutoMod level for the broadcaster.
     *
     * @remarks This field is **null** if the broadcaster has set one or more of the individual settings.
     */
    overall_level: number|null;
    /**
     * The Automod level for discrimination against disability.
     */
    disability: number;
    /**
     * The Automod level for hostility involving aggression.
     */
    aggression: number;
    /**
     * The AutoMod level for discrimination based on sexuality, sex, or gender.
     */
    sexuality_sex_or_gender: number;
    /**
     * The Automod level for discrimination against women.
     */
    misogyny: number;
    /**
     * The Automod level for hostility involving name-calling or insults.
     */
    bullying: number;
    /**
     * The Automod level for profanity.
     */
    swearing: number;
    /**
     * The Automod level for racial discrimination.
     */
    race_ethnicity_or_religion: number;
    /**
     * The Automod level for sexual content.
     */
    sex_based_terms: number;
}

/**
 * The query parameters for the *Get AutoMod Settings* endpoint.
 *
 * @remarks Gets the broadcaster's AutoMod settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-automod-settings
 */
export interface RESTGetAutomodSettingsQueryParams {
    /**
     * The ID of the broadcaster whose AutoMod settings you want to get.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * The list of AutoMod settings.
 *
 * @remarks The list contains a single object that contains all the AutoMod settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#get-automod-settings
 */
export interface RESTGetAutomodSettingsResponseBody extends RESTResponseBody<APIAutomodSettings> {}

/**
 * The query parameters for the *Update AutoMod Settings* endpoint.
 *
 * @remarks Updates the broadcaster's AutoMod settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#update-automod-settings
 */
export interface RESTPutAutomodSettingsQueryParams {
    /**
     * The ID of the broadcaster whose AutoMod settings you want to update.
     */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or a user that has permission to moderate the broadcaster's chat room.
     *
     * @remarks This ID must match the user ID in the user access token.
     */
    moderator_id: string;
}

/**
 * The request body for the *Update AutoMod Settings* endpoint.
 *
 * @remarks Updates the broadcaster's AutoMod settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#update-automod-settings
 */
export interface RESTPutAutomodSettingsRequestBody {
    /**
     * The Automod level for hostility involving aggression.
     */
    aggression?: number;
    /**
     * The Automod level for hostility involving name-calling or insults.
     */
    bullying?: number;
    /**
     * The Automod level for discrimination against disability.
     */
    disability?: number;
    /**
     * The Automod level for discrimination against women.
     */
    misogyny?: number;
    /**
     * The default AutoMod level for the broadcaster.
     */
    overall_level?: number;
    /**
     * The Automod level for racial discrimination.
     */
    race_ethnicity_or_religion?: number;
    /**
     * The Automod level for sexual content.
     */
    sex_based_terms?: number;
    /**
     * The AutoMod level for discrimination based on sexuality, sex, or gender.
     */
    sexuality_sex_or_gender?: number;
    /**
     * The Automod level for profanity.
     */
    swearing?: number;
}

/**
 * The list of AutoMod settings.
 *
 * @remarks The list contains a single object that contains all the AutoMod settings.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation#update-automod-settings
 */
export interface RESTPutAutomodSettingsResponseBody extends RESTResponseBody<APIAutomodSettings> {}
