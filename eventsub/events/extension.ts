import type {EventBroadcaster, EventUser} from "./common";

/**
 * Additional extension product information.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/extension#extension-bits-transaction-create
 */
export interface ExtensionBitsTransactionCreateProduct {
    /**
     * Product name.
     */
    name: string;
    /**
     * Bits involved in the transaction.
     */
    bits: number;
    /**
     * Unique identifier for the product acquired.
     */
    sku: string;
    /**
     * A Boolean value that indicates whether this was a test transaction in which no Bits were used.
     *
     * @remarks Is **true** if the product is in development, or if the broadcaster used the product in their own
     * channel while the extension version installed there is still being tested or reviewed.
     * If `in_development` is **true**, `bits` is **0**.
     */
    in_development: boolean;
}

/**
 * The `extension.bits_transaction.create` subscription type sends a notification when a new transaction is created for
 * a Twitch Extension.
 *
 * @remarks This subscription cannot be created with the WebSocket transport.
 * Through a conduit, notifications are delivered to the conduit's shards, including WebSocket shards.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/extension#extension-bits-transaction-create
 */
export interface ExtensionBitsTransactionCreateEvent extends EventBroadcaster, EventUser {
    /**
     * Client ID of the extension.
     */
    extension_client_id: string;
    /**
     * Transaction ID.
     */
    id: string;
    /**
     * Additional extension product information.
     */
    product: ExtensionBitsTransactionCreateProduct;
}
