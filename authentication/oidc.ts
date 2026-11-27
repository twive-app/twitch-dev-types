/**
 * The non-default claims that you can request, each set to **null**.
 *
 * @remarks If you request `email` or `email_verified`, you must include the `user:read:email` scope.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#requesting-claims
 */
export interface OAuth2RequestedClaims {
    /**
     * Requests the email address of the user that authorized the app.
     */
    email?: null;
    /**
     * Requests whether Twitch has verified the user's email address.
     */
    email_verified?: null;
    /**
     * Requests the URL to the user's profile image.
     */
    picture?: null;
    /**
     * Requests the user's display name.
     */
    preferred_username?: null;
    /**
     * Requests the date and time that the user last updated their profile.
     */
    updated_at?: null;
}

/**
 * The claims object that you string-encode and set as the *claims* query parameter of an OIDC authorization request.
 *
 * @remarks You may specify the same claim in both fields.
 * @example `{"id_token":{"email":null,"email_verified":null},"userinfo":{"picture":null}}`
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#requesting-claims
 */
export interface OAuth2AuthorizeClaims {
    /**
     * The claims to include in the ID token.
     */
    id_token?: OAuth2RequestedClaims;
    /**
     * The claims to make available through the UserInfo endpoint.
     */
    userinfo?: OAuth2RequestedClaims;
}

/**
 * The claims that identify the user that authorized your app.
 *
 * @remarks `aud`, `azp`, `exp`, `iat`, `iss` and `sub` are included by default; the other claims only if you
 * requested them with the *claims* query parameter.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#requesting-claims
 */
export interface OAuth2Claims {
    /**
     * The client ID of the application that requested the user's authorization.
     */
    aud: string;
    /**
     * The client ID of the application that received the user's authorization.
     *
     * @remarks This contains the same value as `aud`.
     */
    azp?: string;
    /**
     * The email address of the user that authorized the app.
     *
     * @remarks If `email_verified` is **false**, then this field will return **null**.
     */
    email?: string|null;
    /**
     * A Boolean value that indicates whether Twitch has verified the user's email address.
     *
     * @remarks Is **true** if Twitch has verified the user's email address.
     */
    email_verified?: boolean;
    /**
     * The UNIX timestamp of when the token expires.
     */
    exp: number;
    /**
     * The UNIX timestamp of when the server issued the token.
     */
    iat: number;
    /**
     * The URI of the issuing authority.
     */
    iss: string;
    /**
     * A URL to the user's profile image if they included one; otherwise, a default image.
     */
    picture?: string;
    /**
     * The user's display name.
     */
    preferred_username?: string;
    /**
     * The ID of the user that authorized the app.
     */
    sub: string;
    /**
     * The date and time that the user last updated their profile.
     */
    updated_at?: string;
}

/**
 * The claims in the payload of an ID token.
 *
 * @remarks An ID token is a JSON Web Token (JWT) that encodes the user's identity.
 * You cannot use the ID token in place of a user or app access token when calling the Twitch API.
 * Validate the token's signature with Twitch's public JSON Web Key (JWK) before trusting its claims.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#validating-an-id-token
 */
export interface OAuth2IdTokenPayload extends OAuth2Claims {
    /**
     * The client ID of the application that received the user's authorization.
     *
     * @remarks This contains the same value as `aud`.
     */
    azp: string;
    /**
     * The nonce string that you passed in the authorization request.
     *
     * @remarks Only included if your authorization request specified the *nonce* query parameter.
     * If this string doesn't match the nonce string that you passed, ignore the response.
     */
    nonce?: string;
}

/**
 * The claims of the user that authorized an access token.
 *
 * @remarks Contains the default claims and any non-default claims that you specified for `userinfo` in the
 * authorization request.
 * You may call this endpoint only with an OAuth access token; you may not call it using an ID token.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#getting-claims-information-from-an-access-token
 */
export interface RESTGetUserInfoResponseBody extends OAuth2Claims {}

/**
 * Twitch's OpenID Connect configuration.
 *
 * @remarks Lets you easily integrate with standard OIDC clients.
 *
 * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc#discovering-supported-claims-and-authorization-uris
 */
export interface RESTGetOpenIDConfigurationResponseBody {
    /**
     * The URI that you use to get an access token, an ID token or an authorization code.
     */
    authorization_endpoint: string;
    /**
     * Whether the *claims* query parameter is supported.
     */
    claims_parameter_supported: boolean;
    /**
     * The claims that Twitch supports.
     *
     * @remarks Use them to set the *claims* query parameter.
     */
    claims_supported: string[];
    /**
     * The algorithms that Twitch uses to sign ID tokens, for example `RS256`.
     */
    id_token_signing_alg_values_supported: string[];
    /**
     * The issuer of the ID tokens.
     *
     * @remarks The ID token's `iss` claim contains this value.
     */
    issuer: string;
    /**
     * The URI of Twitch's public JSON Web Keys (JWK) that you use to validate an ID token.
     */
    jwks_uri: string;
    /**
     * The values that the *response_type* query parameter supports.
     */
    response_types_supported: string[];
    /**
     * The OIDC scopes that Twitch supports.
     */
    scopes_supported: string[];
    /**
     * The subject identifier types that Twitch supports.
     */
    subject_types_supported: string[];
    /**
     * The URI that you use to get an access token in the OIDC Authorization Code Grant Flow.
     */
    token_endpoint: string;
    /**
     * The client authentication methods that the token endpoint supports.
     */
    token_endpoint_auth_methods_supported: string[];
    /**
     * The URI that you use to get the claims of an access token.
     */
    userinfo_endpoint: string;
}
