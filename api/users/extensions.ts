import type {RESTResponseBody} from "../common";

/**
 * The extension types that you can activate for this extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-extensions
 */
export enum APIUserExtensionType {
    /**
     * A panel extension.
     */
    Panel = "panel",
    /**
     * A video component extension.
     */
    Component = "component",
    /**
     * A video overlay extension.
     */
    Overlay = "overlay",
    /**
     * A mobile extension.
     */
    Mobile = "mobile",
}

/**
 * An item in the list of extensions that the user has installed.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-extensions
 */
export interface APIUserExtension {
    /**
     * An ID that identifies the extension.
     */
    id: string;
    /**
     * The extension's version.
     */
    version: string;
    /**
     * The extension's name.
     */
    name: string;
    /**
     * A Boolean value that determines whether the extension is configured and can be activated.
     *
     * @remarks Is **true** if the extension is configured and can be activated.
     */
    can_activate: boolean;
    /**
     * The extension types that you can activate for this extension.
     */
    type: APIUserExtensionType[];
}

/**
 * The list of extensions that the user has installed.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-extensions
 */
export interface RESTGetUserExtensionsResponseBody extends RESTResponseBody<APIUserExtension> {}

/**
 * An extension that the broadcaster has installed in a slot.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-active-extensions
 */
export interface APIUserActiveExtension {
    /**
     * A Boolean value that determines the extension’s activation state.
     *
     * @remarks If **false**, the user has not configured this extension, and the object contains only this field.
     */
    active: boolean;
    /**
     * An ID that identifies the extension.
     */
    id?: string;
    /**
     * The extension's version.
     */
    version?: string;
    /**
     * The extension's name.
     */
    name?: string;
    /**
     * The x-coordinate where the extension is placed.
     *
     * @remarks This field is only present if the extension type is **component**.
     */
    x?: number;
    /**
     * The y-coordinate where the extension is placed.
     *
     * @remarks This field is only present if the extension type is **component**.
     */
    y?: number;
}

/**
 * The active extensions that the broadcaster has installed.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-active-extensions
 */
export type APIUserActiveExtensionsList = {
    /**
     * The key is the extension type.
     */
    [key in Exclude<APIUserExtensionType, APIUserExtensionType.Mobile>]: {
        /**
         * The key is a sequential number beginning with 1.
         *
         * @remarks For the **component** type, the dictionary always contains the keys 1, 2 and 3, one for each
         * component slot (a broadcaster can activate up to three component extensions).
         */
        [key: string]: APIUserActiveExtension;
    };
};

/**
 * The query parameters for the *Get User Active Extensions* endpoint.
 *
 * @remarks Gets the active extensions that the broadcaster has installed for each configuration.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-active-extensions
 */
export interface RESTGetUserActiveExtensionsQueryParams {
    /**
     * The ID of the broadcaster whose active extensions you want to get.
     *
     * @remarks This parameter is required if you specify an app access token and is optional if you specify a user
     * access token.
     * If you specify a user access token and don't specify this parameter, the API uses the user ID from the access
     * token.
     */
    user_id?: string;
}

/**
 * The active extensions that the broadcaster has installed.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#get-user-active-extensions
 */
export interface RESTGetUserActiveExtensionsResponseBody {
    /**
     * The active extensions that the broadcaster has installed.
     */
    data: APIUserActiveExtensionsList;
}

/**
 * The extensions to update.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#update-user-extensions
 */
export type RESTPutUserExtensionsRequestBodyData = {
    /**
     * The key is the extension type.
     */
    [key in APIUserExtensionType]: {
        /**
         * The key is a sequential number beginning with 1.
         */
        [key: string]: Omit<APIUserActiveExtension, "name">;
    };
}

/**
 * The request body for the *Update User Extensions* endpoint.
 *
 * @remarks Updates an installed extension's information.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#update-user-extensions
 */
export interface RESTPutUserExtensionsRequestBody {
    /**
     * The extensions to update.
     *
     * @remarks The *data* field is a dictionary of extension types.
     * The dictionary's possible keys are: panel, overlay, or component.
     * The key's value is a dictionary of extensions.
     * For the extension's dictionary, the key is a sequential number beginning with 1.
     * For panel and overlay extensions, the key's value is an object that contains the following fields: `active`
     * (true/false), `id` (the extension's ID), and `version` (the extension's version).
     * For component extensions, the key's value includes the above fields plus the `x` and `y` fields, which identify
     * the coordinate where the extension is placed.
     */
    data: RESTPutUserExtensionsRequestBodyData;
}

/**
 * The extensions that the broadcaster updated.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users#update-user-extensions
 */
export interface RESTPutUserExtensionsResponseBody {
    /**
     * The extensions that the broadcaster updated.
     */
    data: APIUserActiveExtensionsList;
}
