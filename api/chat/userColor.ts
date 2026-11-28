
/**
 * The Hex color code that the user uses in chat for their name.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-chat-color
 */
export enum APIUserChatColor {
    /**
     * Blue
     */
    Blue = "blue",
    /**
     * Blue violet
     */
    BlueViolet = "blue_violet",
    /**
     * Cadet blue
     */
    CadetBlue = "cadet_blue",
    /**
     * Chocolate
     */
    Chocolate = "chocolate",
    /**
     * Coral
     */
    Coral = "coral",
    /**
     * Dodger blue
     */
    DodgerBlue = "dodger_blue",
    /**
     * Firebrick
     */
    FireBrick = "firebrick",
    /**
     * Golden rod
     */
    GoldenRod = "golden_rod",
    /**
     * Green
     */
    Green = "green",
    /**
     * Hot pink
     */
    HotPink = "hot_pink",
    /**
     * Orange red
     */
    OrangeRed = "orange_red",
    /**
     * Red
     */
    Red = "red",
    /**
     * Sea green
     */
    SeaGreen = "sea_green",
    /**
     * Spring green
     */
    SpringGreen = "spring_green",
    /**
     * Yellow green
     */
    YellowGreen = "yellow_green",
}

/**
 * An item in the list of users and the color code they use for their name.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-chat-color
 */
export interface APIUserChatColorInfo {
    /**
     * An ID that uniquely identifies the user.
     */
    user_id: string;
    /**
     * The user's login name.
     */
    user_login: string;
    /**
     * The user's display name.
     */
    user_name: string;
    /**
     * The Hex color code that the user uses in chat for their name.
     * 
     * @remarks If the user hasn’t specified a color in their settings, the string is empty.
     */
    color: APIUserChatColor|string;
}

/**
 * The query parameters for the *Get User Chat Color* endpoint.
 *
 * @remarks Gets the color used for the user's name in chat.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-chat-color
 */
export interface RESTGetUserChatColorQueryParams {
    /**
     * The ID of the user whose username color you want to get.
     *
     * @remarks To specify more than one user, include the *user_id* parameter for each user to get.
     * For example, `&user_id=1234&user_id=5678`.
     * The maximum number of IDs that you may specify is 100.
     * The API ignores duplicate IDs and IDs that weren't found, but duplicate IDs count toward the maximum.
     */
    user_id: string;
}

/**
 * The list of users and the color code they use for their name.
 *
 * @remarks Is **null** if none of the specified users were found.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-chat-color
 */
export interface RESTGetUserChatColorResponseBody {
    /**
     * The list of users and the color code they use for their name.
     *
     * @remarks Is **null** if none of the specified users were found.
     */
    data: APIUserChatColorInfo[]|null;
}

/**
 * The query parameters for the *Update User Chat Color* endpoint.
 *
 * @remarks Updates the color used for the user's name in chat.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat#update-user-chat-color
 */
export interface RESTPutUserChatColorQueryParams {
    /**
     * The ID of the user whose chat color you want to update.
     *
     * @remarks This ID must match the user ID in the access token.
     */
    user_id: string;
    /**
     * The color to use for the user's name in chat.
     *
     * @remarks All users may specify one of the following named color values.
     */
    color: APIUserChatColor|string;
}
