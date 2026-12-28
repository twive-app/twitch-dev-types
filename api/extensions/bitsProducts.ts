import type {RESTResponseBody} from "../common";

/**
 * An object that contains the product's cost information.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-bits-products
 */
export interface APIExtensionBitsProductCost {
    /**
     * The product’s price.
     *
     * @remarks The minimum price is 1 and the maximum is 10000.
     */
    amount: number;
    /**
     * The type of currency.
     */
    type: "bits";
}

/**
 * An item in the list of Bits products that the extension created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-bits-products
 */
export interface APIExtensionBitsProduct {
    /**
     * The product’s SKU.
     * @remarks The SKU is unique across an extension’s products.
     */
    sku: string;
    /**
     * An object that contains the product's cost information.
     *
     * @remarks Is **null** if the product doesn't have a cost.
     */
    cost: APIExtensionBitsProductCost|null;
    /**
     * A Boolean value that indicates whether the product is in development.
     *
     * @remarks If **true**, the product is not available for public use.
     */
    in_development: boolean;
    /**
     * The product’s name as displayed in the extension.
     */
    display_name: string;
    /**
     * The date and time, in RFC3339 format, when the product expires.
     *
     * @remarks Is **null** if the product doesn't expire.
     */
    expiration: string|null;
    /**
     * A Boolean value that determines whether Bits product purchase events are broadcast to all instances of an
     * extension on a channel.
     *
     * @remarks The events are broadcast via the **onTransactionComplete** helper callback.
     * Is **true** if the event is broadcast to all instances.
     */
    is_broadcast: boolean;
}

/**
 * The query parameters for the *Get Extension Bits Products* endpoint.
 *
 * @remarks Gets the list of Bits products that belongs to the extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-bits-products
 */
export interface RESTGetExtensionBitsProductsQueryParams {
    /**
     * A Boolean value that determines whether to include expired Bits products in the response.
     *
     * @remarks Expired products are products whose expiration date is in the past; the Extensions console shows them as
     * Deprecated.
     * The default is **false**.
     */
    should_include_all?: boolean;
}

/**
 * A list of Bits products that the extension created.
 *
 * @remarks The list is in ascending SKU order.
 * The list is empty if the extension hasn't created any products, or they're all expired.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-bits-products
 */
export interface RESTGetExtensionBitsProductsResponseBody extends RESTResponseBody<APIExtensionBitsProduct> {}

/**
 * The request body for the *Update Extension Bits Product* endpoint.
 *
 * @remarks Adds or updates a Bits product that the extension created.
 * Each request replaces the whole product, so include every field each time you update a product.
 * If omitted, `in_development` and `is_broadcast` are reset to **false** and `expiration` is removed, which makes an
 * expired/deprecated product available again.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#update-extension-bits-product
 */
export interface RESTPutExtensionBitsProductRequestBody {
    /**
     * The product's SKU.
     *
     * @remarks The SKU must be unique within an extension.
     * The product's SKU cannot be changed.
     * The SKU may contain only alphanumeric characters, dashes (-), underscores (_), and periods (.) and is limited to
     * a maximum of 255 characters.
     * No spaces.
     */
    sku: string;
    /**
     * An object that contains the product's cost information.
     */
    cost: APIExtensionBitsProductCost;
    /**
     * The product's name as displayed in the extension.
     *
     * @remarks The name must be valid UTF-8 and may contain a maximum of 255 bytes.
     */
    display_name: string;
    /**
     * A Boolean value that indicates whether the product is in development.
     *
     * @remarks Set to **true** if the product is in development and not available for public use.
     * The default is **false**.
     */
    in_development?: boolean;
    /**
     * The date and time, in RFC3339 format, when the product expires.
     *
     * @remarks If not set, the product does not expire, and any expiration the product had is removed.
     * To disable the product, set the expiration date to a date in the past.
     */
    expiration?: string;
    /**
     * A Boolean value that determines whether Bits product purchase events are broadcast to all instances of the
     * extension on a channel.
     *
     * @remarks The events are broadcast via the 'onTransactionComplete' helper callback.
     * The default is **false**.
     */
    is_broadcast?: boolean;
}

/**
 * A list that contains the product that you added or updated.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#update-extension-bits-product
 */
export interface RESTPutExtensionBitsProductResponseBody extends RESTResponseBody<APIExtensionBitsProduct> {}
