import type {EventBroadcaster, EventModerator} from "../common";

/**
 * The `automod.settings.update` subscription type sends a notification each time a broadcaster's AutoMod settings are
 * saved, even if no level changed.
 *
 * @remarks This includes the changes that Shield Mode makes when it's turned on or off, and default settings that
 * Twitch applies automatically.
 * The notification contains all of the channel's current levels, not only the ones that changed.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-settings-update
 */
export interface AutomodSettingsUpdateEvent extends EventBroadcaster, EventModerator {
    /**
     * The Automod level for hostility involving name-calling or insults.
     */
    bullying: number;
    /**
     * The default AutoMod level for the broadcaster.
     *
     * @remarks This field is **null** if the channel's AutoMod settings don't match one of the default levels, such as
     * when the broadcaster has set one or more of the individual settings.
     */
    overall_level: number|null;
    /**
     * The Automod level for discrimination against disability.
     */
    disability: number;
    /**
     * The Automod level for racial discrimination.
     */
    race_ethnicity_or_religion: number;
    /**
     * The Automod level for discrimination against women.
     */
    misogyny: number;
    /**
     * The AutoMod level for discrimination based on sexuality, sex, or gender.
     */
    sexuality_sex_or_gender: number;
    /**
     * The Automod level for hostility involving aggression.
     */
    aggression: number;
    /**
     * The Automod level for sexual content.
     */
    sex_based_terms: number;
    /**
     * The Automod level for profanity.
     */
    swearing: number;
}
