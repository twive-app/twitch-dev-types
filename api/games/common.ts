/**
 * An item in the list of categories and games.
 *
 * @see https://dev.twitch.tv/docs/api/reference/games#get-games
 */
export interface APIGame {
    /**
     * An ID that identifies the category or game.
     */
    id: string;
    /**
     * The category’s or game’s name.
     */
    name: string;
    /**
     * A URL to the category’s or game’s box art.
     *
     * @remarks You must replace the `{width}x{height}` placeholder with the size of image you want.
     */
    box_art_url: string;
    /**
     * The ID that {@link https://www.igdb.com/ IGDB} uses to identify this game.
     *
     * @remarks If the IGDB ID is not available to Twitch, this field is set to an empty string.
     */
    igdb_id: string;
}
