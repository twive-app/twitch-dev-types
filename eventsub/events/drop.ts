import type {EventUser} from "./common";

/**
 * The granted entitlement.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/drop#drop-entitlement-grant
 */
export interface DropEntitlement extends EventUser {
    /**
     * The ID of the organization that owns the game that has Drops enabled.
     */
    organization_id: string;
    /**
     * The ID of the category (game) that the Drop's benefit is for.
     */
    category_id: string;
    /**
     * The category name.
     */
    category_name: string;
    /**
     * The campaign this entitlement is associated with.
     */
    campaign_id: string;
    /**
     * Unique identifier of the entitlement.
     *
     * @remarks Use this to de-duplicate entitlements.
     */
    entitlement_id: string;
    /**
     * Identifier of the Benefit.
     */
    benefit_id: string;
    /**
     * The UTC date and time (in RFC3339 format) of when the user earned the Drop.
     *
     * @remarks The notification is sent when the user claims the Drop, so this can be earlier than the notification.
     */
    created_at: string;
}

/**
 * The `drop.entitlement.grant` subscription type sends a notification when a user claims a Drop and is granted an
 * entitlement for it.
 *
 * @remarks Each reward in the claimed Drop that your game fulfills produces its own entitlement.
 * Rewards that Twitch fulfills itself, such as badges and emotes, don't send this notification.
 * This subscription type is only supported by Webhooks.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/drop#drop-entitlement-grant
 */
export interface DropEntitlementGrantEvent {
    /**
     * Individual event ID, as assigned by EventSub.
     *
     * @remarks Use this for de-duplicating messages.
     */
    id: string;
    /**
     * The granted entitlement.
     */
    data: DropEntitlement;
}
