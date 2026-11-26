import type {RESTResponseBody} from "../common";

/**
 * A shared secret of an extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
 */
export interface APIExtensionSecret {
    /**
     * The raw secret that you use with JWT encoding.
     */
    content: string;
    /**
     * The UTC date and time (in RFC3339 format) that you may begin using this secret to sign a JWT.
     */
    active_at: string;
    /**
     * The UTC date and time (in RFC3339 format) that you must stop using this secret to decode a JWT.
     */
    expires_at: string;
}

/**
 * An item in the list of shared secrets that the extension created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
 */
export interface APIExtensionSharedSecrets {
    /**
     * The version number that identifies this definition of the secret’s data.
     */
    format_version: number;
    /**
     * The list of secrets.
     */
    secrets: APIExtensionSecret[];
}

/**
 * The query parameters for the *Get Extension Secrets* endpoint.
 *
 * @remarks Gets an extension's list of shared secrets.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
 */
export interface RESTGetExtensionSecretsQueryParams {
    /**
     * The ID of the extension whose shared secrets you want to get.
     */
    extension_id: string;
}

/**
 * The list of shared secrets that the extension created.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
 */
export interface RESTGetExtensionSecretsResponseBody extends RESTResponseBody<APIExtensionSharedSecrets> {}

/**
 * The query parameters for the *Create Extension Secret* endpoint.
 *
 * @remarks Creates a shared secret used to sign and verify JWT tokens.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#create-extension-secret
 */
export interface RESTPostExtensionSecretQueryParams {
    /**
     * The ID of the extension to apply the shared secret to.
     */
    extension_id: string;
    /**
     * The amount of time, in seconds, to delay activating the secret.
     *
     * @remarks The delay should provide enough time for instances of the extension to gracefully switch over to the new
     * secret.
     * The minimum delay is 300 seconds (5 minutes).
     * The default is 300 seconds.
     */
    delay?: number;
}

/**
 * A list that contains the newly added secrets.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#create-extension-secret
 */
export interface RESTPostExtensionSecretResponseBody extends RESTResponseBody<APIExtensionSharedSecrets> {}
