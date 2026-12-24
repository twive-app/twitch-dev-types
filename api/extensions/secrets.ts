import type {RESTResponseBody} from "../common";

/**
 * A shared secret of an extension.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
 */
export interface APIExtensionSecret {
    /**
     * The secret, base64-encoded.
     *
     * @remarks Decode it to get the key that you use to sign and verify JWTs.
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
     * The list of secrets that haven't expired, ordered from oldest to newest.
     */
    secrets: APIExtensionSecret[];
}

/**
 * The query parameters for the *Get Extension Secrets* endpoint.
 *
 * @remarks Gets the extension's current shared secrets.
 * Expired secrets aren't included.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
 */
export interface RESTGetExtensionSecretsQueryParams {
    /**
     * The ID of the extension whose shared secrets you want to get.
     *
     * @remarks Must match the client ID in the Client-Id header.
     */
    extension_id: string;
}

/**
 * A list that contains one object with the extension's current shared secrets.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
 */
export interface RESTGetExtensionSecretsResponseBody extends RESTResponseBody<APIExtensionSharedSecrets> {}

/**
 * The query parameters for the *Create Extension Secret* endpoint.
 *
 * @remarks Creates a shared secret used to sign and verify JWT tokens.
 * The new secret becomes active after the delay you specify.
 * Your current secrets keep working until 65 minutes after the new secret's `active_at` time, and then they expire.
 * Use this function only when you are ready to use the new secret it returns.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#create-extension-secret
 */
export interface RESTPostExtensionSecretQueryParams {
    /**
     * The ID of the extension to apply the shared secret to.
     *
     * @remarks Must match the client ID in the Client-Id header.
     */
    extension_id: string;
    /**
     * The amount of time, in seconds, to delay activating the secret.
     *
     * @remarks The delay should provide enough time for instances of the extension to gracefully switch over to the new
     * secret.
     * The minimum delay is 300 seconds (5 minutes), and there is no maximum.
     * The default is 300 seconds.
     */
    delay?: number;
}

/**
 * A list that contains one object with all of the extension's current secrets.
 *
 * @remarks The list contains your existing secrets, with their updated expiration times, followed by the new secret.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions#create-extension-secret
 */
export interface RESTPostExtensionSecretResponseBody extends RESTResponseBody<APIExtensionSharedSecrets> {}
