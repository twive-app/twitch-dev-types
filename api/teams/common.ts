/**
 * The base fields of a Twitch team.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams#get-teams
 */
export interface APIBaseTeam {
    /**
     * A URL to the team’s background image.
     *
     * @remarks This field is **null** if the team does not have a background image set.
     */
    background_image_url: string|null;
    /**
     * A URL to the team’s banner.
     *
     * @remarks This field is **null** if the team does not have a banner image set.
     */
    banner: string|null;
    /**
     * The UTC date and time (in RFC3339 format) of when the team was created.
     */
    created_at: string|null;
    /**
     * The UTC date and time (in RFC3339 format) of the last time the team was updated.
     */
    updated_at: string|null;
    /**
     * The team’s description.
     *
     * @remarks The description may contain formatting such as Markdown, HTML, newline (\n) characters, etc.
     */
    info: string;
    /**
     * A URL to a thumbnail image of the team's logo.
     *
     * @remarks This field is **null** if the team does not have a logo set.
     */
    thumbnail_url: string|null;
    /**
     * The team’s name.
     */
    team_name: string;
    /**
     * The team’s display name.
     */
    team_display_name: string;
    /**
     * An ID that identifies the team.
     */
    id: string;
}
