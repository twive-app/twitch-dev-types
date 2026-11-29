import type {EventBroadcaster, EventModerator} from "../common";

/**
 * The status change applied to the terms.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-terms-update
 */
export enum AutomodTermsUpdateAction {
    /**
     * A term was added to the list of permitted terms.
     */
    AddPermitted = "add_permitted",
    /**
     * A term was removed from the list of permitted terms.
     */
    RemovePermitted = "remove_permitted",
    /**
     * A term was added to the list of blocked terms.
     */
    AddBlocked = "add_blocked",
    /**
     * A term was removed from the list of blocked terms.
     */
    RemoveBlocked = "remove_blocked"
}

/**
 * The `automod.terms.update` subscription type sends a notification when a term is added to or removed from the
 * broadcaster's AutoMod blocked terms or permitted terms list.
 *
 * @remarks Changes to private terms are not sent.
 * Adding a term that's on the other list moves it to the new list.
 * You receive only the **add_blocked** or **add_permitted** notification, not a **remove_permitted** or
 * **remove_blocked** notification for the list the term left.
 * If the broadcaster removes a blocked term without logging the removal for moderators, no notification is sent.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/automod#automod-terms-update
 */
export interface AutomodTermsUpdateEvent extends EventBroadcaster, EventModerator {
    /**
     * The status change applied to the terms.
     */
    action: AutomodTermsUpdateAction;
    /**
     * Indicates whether this term was added or removed due to an AutoMod message approve/deny action.
     */
    from_automod: boolean;
    /**
     * The list of terms that had a status change.
     */
    terms: string[];
}
