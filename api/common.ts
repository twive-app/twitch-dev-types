/**
 * The base response body of the Twitch API, which wraps the returned items in a `data` list.
 */
export interface RESTResponseBody<T> {
    /**
     * A list of items that were returned.
     */
    data: T[];
}

/**
 * The base response body of a paginated Twitch API endpoint.
 *
 * @see https://dev.twitch.tv/docs/api/guide/#pagination
 */
export interface RESTPaginatedResponseBody<T> extends RESTResponseBody<T> {
    /**
     * The information used to page through the list of results.
     *
     * @remarks The object is empty if there are no more pages left to page through.
     * {@link https://dev.twitch.tv/docs/api/guide/#pagination Read More}
     */
    pagination: {
        /**
         * The cursor used to get the next page of results.
         *
         * @remarks Set the request’s after or before query parameter to this value depending on
         * whether you’re paging forwards or backwards.
         */
        cursor?: string;
    };
}

/**
 * The query parameters used to page through a list of results.
 *
 * @see https://dev.twitch.tv/docs/api/guide/#pagination
 */
export interface RESTPaginationQueryParams {
    /**
     * Use to get the next page of results.
     */
    after?: string;
    /**
     * Use to get the previous page of results.
     */
    before?: string;
    /**
     * Use to specify the number of items to include per page.
     */
    first?: number;
}

/**
 * The response body that the Twitch API returns when a request fails.
 */
export interface RESTErrorResponseBody {
    /**
     * A small description of the error that occurred.
     */
    error: string;
    /**
     * The error code returned by the API.
     */
    status: number;
    /**
     * A detailed message explaining the error.
     */
    message: string;
}

/**
 * A reporting window with a start and an end date.
 */
export interface APIDateRange {
    /**
     * The reporting window's start date.
     */
    started_at: string;
    /**
     * The reporting window's end date.
     */
    ended_at: string;
}

/**
 * A set of image URLs in three sizes.
 */
export interface APIImageSet {
    /**
     * The URL to a small version of the image.
     */
    url_1x: string;
    /**
     * The URL to a medium version of the image.
     */
    url_2x: string;
    /**
     * The URL to a large version of the image.
     */
    url_4x: string;
}

/**
 * The partial information of a user.
 */
export interface APIPartialUser {
    /**
     * The ID of the user.
     */
    user_id: string;
    /**
     * The user's login name.
     */
    user_login: string;
    /**
     * The user's display name.
     */
    user_name: string;
}

/**
 * The settings used to limit the number of redemptions per live stream.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-custom-power-up
 */
export interface APIMaxPerStreamSetting {
    /**
     * A Boolean value that determines whether a limit on the number of redemptions allowed per live stream is applied.
     */
    is_enabled: boolean;
    /**
     * The maximum number of redemptions allowed per live stream.
     */
    max_per_stream: number;
}

/**
 * The settings used to limit the number of redemptions per user per live stream.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-custom-power-up
 */
export interface APIMaxPerUserPerStreamSetting {
    /**
     * A Boolean value that determines whether a limit on the number of redemptions allowed per user per live stream
     * is applied.
     */
    is_enabled: boolean;
    /**
     * The maximum number of redemptions allowed per user per live stream.
     */
    max_per_user_per_stream: number;
}

/**
 * The settings used for a cooldown period between redemptions.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward
 * @see https://dev.twitch.tv/docs/api/reference/bits#get-custom-power-up
 */
export interface APIGlobalCooldownSetting {
    /**
     * A Boolean value that determines whether a cooldown period is applied.
     */
    is_enabled: boolean;
    /**
     * The cooldown period, in seconds.
     */
    global_cooldown_seconds: number;
}

/**
 * The URLs of all Twitch API endpoints.
 *
 * @remarks Several endpoints share the same URL and differ only in their HTTP method (see `@httpMethod`).
 */
export enum APIEndpoint {
    /**
     * Starts a commercial on the specified channel.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/ads#start-commercial
     */
    StartCommercial = "https://api.twitch.tv/helix/channels/commercial",
    /**
     * Gets the ad schedule related information, including snooze, when the last ad was run, when the next ad is
     * scheduled, and if the channel is currently in pre-roll free time.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/ads#get-ad-schedule
     */
    GetAdSchedule = "https://api.twitch.tv/helix/channels/ads",
    /**
     * Pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/ads#snooze-next-ad
     */
    SnoozeNextAd = "https://api.twitch.tv/helix/channels/ads/schedule/snooze",
    /**
     * Gets an analytics report for one or more extensions.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/analytics#get-extension-analytics
     */
    GetExtensionAnalytics = "https://api.twitch.tv/helix/analytics/extensions",
    /**
     * Gets an analytics report for one or more games.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/analytics#get-game-analytics
     */
    GetGameAnalytics = "https://api.twitch.tv/helix/analytics/games",
    /**
     * Gets the Bits leaderboard for the authenticated broadcaster.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/bits#get-bits-leaderboard
     */
    GetBitsLeaderboard = "https://api.twitch.tv/helix/bits/leaderboard",
    /**
     * Gets a list of Cheermotes that users can use to cheer Bits in any Bits-enabled channel’s chat room.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/bits#get-cheermotes
     */
    GetCheermotes = "https://api.twitch.tv/helix/bits/cheermotes",
    /**
     * Gets a list of custom Power-ups that the specified broadcaster created.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/bits#get-custom-power-up
     */
    GetCustomPowerUp = "https://api.twitch.tv/helix/bits/custom_power_ups",
    /**
     * Creates a Custom Power-up in the broadcaster's channel.
     *
     * @remarks Currently in **open beta**.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/bits#create-custom-power-up
     */
    CreateCustomPowerUp = "https://api.twitch.tv/helix/bits/custom_power_ups",
    /**
     * Updates a Custom Power-up.
     *
     * @remarks Currently in **open beta**.
     * The app used to create the Custom Power-up is the only app that may update it.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/bits#update-custom-power-up
     */
    UpdateCustomPowerUp = "https://api.twitch.tv/helix/bits/custom_power_ups",
    /**
     * Deletes a Custom Power-up that the broadcaster created.
     *
     * @remarks Currently in **open beta**.
     * The app used to create the Custom Power-up is the only app that may delete it.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/bits#delete-custom-power-up
     */
    DeleteCustomPowerUp = "https://api.twitch.tv/helix/bits/custom_power_ups",
    /**
     * Gets an extension’s list of transactions.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/bits#get-extension-transactions
     */
    GetExtensionTransactions = "https://api.twitch.tv/helix/extensions/transactions",
    /**
     * Gets information about one or more channels.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-information
     */
    GetChannelInformation = "https://api.twitch.tv/helix/channels",
    /**
     * Updates a channel’s properties.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/channels#modify-channel-information
     */
    ModifyChannelInformation = "https://api.twitch.tv/helix/channels",
    /**
     * Gets the broadcaster’s list editors.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-editors
     */
    GetChannelEditors = "https://api.twitch.tv/helix/channels/editors",
    /**
     * Gets a list of broadcasters that the specified user follows.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/channels#get-followed-channels
     */
    GetFollowedChannels = "https://api.twitch.tv/helix/channels/followed",
    /**
     * Gets a list of users that follow the specified broadcaster.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/channels#get-channel-followers
     */
    GetChannelFollowers = "https://api.twitch.tv/helix/channels/followers",
    /**
     * Creates a Custom Reward in the broadcaster’s channel.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/channel-points#create-custom-rewards
     */
    CreateCustomRewards = "https://api.twitch.tv/helix/channel_points/custom_rewards",
    /**
     * Deletes a custom reward that the broadcaster created.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/channel-points#delete-custom-reward
     */
    DeleteCustomReward = "https://api.twitch.tv/helix/channel_points/custom_rewards",
    /**
     * Gets a list of custom rewards that the specified broadcaster created.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward
     */
    GetCustomReward = "https://api.twitch.tv/helix/channel_points/custom_rewards",
    /**
     * Gets a list of redemptions for the specified custom reward.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/channel-points#get-custom-reward-redemption
     */
    GetCustomRewardRedemptions = "https://api.twitch.tv/helix/channel_points/custom_rewards/redemptions",
    /**
     * Updates a custom reward.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-custom-reward
     */
    UpdateCustomReward = "https://api.twitch.tv/helix/channel_points/custom_rewards",
    /**
     * Updates a redemption’s status.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/channel-points#update-redemption-status
     */
    UpdateRedemptionStatus = "https://api.twitch.tv/helix/channel_points/custom_rewards/redemptions",
    /**
     * Gets information about the charity campaign that a broadcaster is running.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign
     */
    GetCharityCampaign = "https://api.twitch.tv/helix/charity/campaigns",
    /**
     * Gets the list of donations that users have made to the broadcaster’s active charity campaign.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/charity#get-charity-campaign-donations
     */
    GetCharityCampaignDonations = "https://api.twitch.tv/helix/charity/donations",
    /**
     * Gets the list of users that are connected to the broadcaster’s chat session.
     * You can check the roles of up to 100 users.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-chatters
     */
    GetChatters = "https://api.twitch.tv/helix/chat/chatters",
    /**
     * Gets the broadcaster’s list of custom emotes.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-channel-emotes
     */
    GetChannelEmotes = "https://api.twitch.tv/helix/chat/emotes",
    /**
     * Gets the list of global emotes.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-global-emotes
     */
    GetGlobalEmotes = "https://api.twitch.tv/helix/chat/emotes/global",
    /**
     * Gets emotes for one or more specified emote sets.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-emote-sets
     */
    GetEmoteSets = "https://api.twitch.tv/helix/chat/emotes/set",
    /**
     * Gets the broadcaster’s list of custom chat badges.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-channel-chat-badges
     */
    GetChannelChatBadges = "https://api.twitch.tv/helix/chat/badges",
    /**
     * Gets Twitch’s list of chat badges, which users may use in any channel’s chat room.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-global-chat-badges
     */
    GetGlobalChatBadges = "https://api.twitch.tv/helix/chat/badges/global",
    /**
     * Gets the broadcaster’s chat settings.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-chat-settings
     */
    GetChatSettings = "https://api.twitch.tv/helix/chat/settings",
    /**
     * Retrieves the active shared chat session for a channel.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-shared-chat-session
     */
    GetSharedChatSession = "https://api.twitch.tv/helix/shared_chat/session",
    /**
     * Retrieves emotes available to the user across all channels.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-emotes
     */
    GetUserEmotes = "https://api.twitch.tv/helix/chat/emotes/user",
    /**
     * Updates the broadcaster’s chat settings.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/chat#update-chat-settings
     */
    UpdateChatSettings = "https://api.twitch.tv/helix/chat/settings",
    /**
     * Sends an announcement to the broadcaster’s chat room.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-announcement
     */
    SendChatAnnouncement = "https://api.twitch.tv/helix/chat/announcements",
    /**
     * Sends a Shoutout to the specified broadcaster.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/chat#send-a-shoutout
     */
    SendAShoutout = "https://api.twitch.tv/helix/chat/shoutouts",
    /**
     * Sends a message to the broadcaster’s chat room.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/chat#send-chat-message
     */
    SendChatMessage = "https://api.twitch.tv/helix/chat/messages",
    /**
     * Gets the currently pinned message for the specified broadcaster's chat room, including message fragments.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-pinned-chat-message
     */
    GetPinnedChatMessage = "https://api.twitch.tv/helix/chat/pins",
    /**
     * Pins a chat message to the top of the specified broadcaster's chat room.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/chat#pin-chat-message
     */
    PinChatMessage = "https://api.twitch.tv/helix/chat/pins",
    /**
     * Updates the duration of an existing pinned chat message.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/chat#update-pinned-chat-message
     */
    UpdatePinnedChatMessage = "https://api.twitch.tv/helix/chat/pins",
    /**
     * Unpins a pinned chat message from the specified broadcaster's chat room.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/chat#unpin-chat-message
     */
    UnpinChatMessage = "https://api.twitch.tv/helix/chat/pins",
    /**
     * Gets the color used for the user’s name in chat.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/chat#get-user-chat-color
     */
    GetUserChatColor = "https://api.twitch.tv/helix/chat/color",
    /**
     * Updates the color used for the user’s name in chat.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/chat#update-user-chat-color
     */
    UpdateUserChatColor = "https://api.twitch.tv/helix/chat/color",
    /**
     * Creates a clip from the broadcaster’s stream.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/clips#create-clip
     */
    CreateClip = "https://api.twitch.tv/helix/clips",
    /**
     * Creates a clip from the broadcaster’s VOD.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/clips#create-clip-from-vod
     */
    CreateClipFromVOD = "https://api.twitch.tv/helix/videos/clips",
    /**
     * Gets one or more video clips that were captured from streams.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips
     */
    GetClips = "https://api.twitch.tv/helix/clips",
    /**
     * Provides URLs to download the video file(s) for the specified clips.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/clips#get-clips-download
     */
    GetClipsDownload = "https://api.twitch.tv/helix/clips/downloads",
    /**
     * Gets the conduits for a client ID.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduits
     */
    GetConduits = "https://api.twitch.tv/helix/eventsub/conduits",
    /**
     * Creates a new conduit.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/conduits#create-conduits
     */
    CreateConduits = "https://api.twitch.tv/helix/eventsub/conduits",
    /**
     * Updates a conduit’s shard count.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduits
     */
    UpdateConduits = "https://api.twitch.tv/helix/eventsub/conduits",
    /**
     * Deletes a specified conduit.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/conduits#delete-conduit
     */
    DeleteConduit = "https://api.twitch.tv/helix/eventsub/conduits",
    /**
     *  Gets a lists of all shards for a conduit.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/conduits#get-conduit-shards
     */
    GetConduitShards = "https://api.twitch.tv/helix/eventsub/conduits/shards",
    /**
     * Updates shard(s) for a conduit.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/conduits#update-conduit-shards
     */
    UpdateConduitShards = "https://api.twitch.tv/helix/eventsub/conduits/shards",
    /**
     * Gets information about Twitch content classification labels.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/ccls#get-content-classification-labels
     */
    GetContentClassificationLabels = "https://api.twitch.tv/helix/content_classification_labels",
    /**
     * Gets an organization’s list of entitlements that have been granted to a game, a user, or both.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/entitlements#get-drops-entitlements
     */
    GetDropsEntitlements = "https://api.twitch.tv/helix/entitlements/drops",
    /**
     * Updates the Drop entitlement’s fulfillment status.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/entitlements#update-drops-entitlements
     */
    UpdateDropsEntitlements = "https://api.twitch.tv/helix/entitlements/drops",
    /**
     * Gets one or more configuration segments that your extension stored in the Extension Configuration Service.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-configuration-segment
     */
    GetExtensionConfigurationSegment = "https://api.twitch.tv/helix/extensions/configurations",
    /**
     * Updates a configuration segment.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/extensions#set-extension-configuration-segment
     */
    SetExtensionConfigurationSegment = "https://api.twitch.tv/helix/extensions/configurations",
    /**
     * Updates the extension’s required_configuration string.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/extensions#set-extension-required-configuration
     */
    SetExtensionRequiredConfiguration = "https://api.twitch.tv/helix/extensions/required_configuration",
    /**
     * Sends a message to one or more viewers.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-pubsub-message
     */
    SendExtensionPubSubMessage = "https://api.twitch.tv/helix/extensions/pubsub",
    /**
     * Gets a list of broadcasters that are streaming live and have activated the released version of the extension.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-live-channels
     */
    GetExtensionLiveChannels = "https://api.twitch.tv/helix/extensions/live",
    /**
     * Gets the extension's current shared secrets.
     *
     * @remarks Expired secrets aren't included.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-secrets
     */
    GetExtensionSecrets = "https://api.twitch.tv/helix/extensions/jwt/secrets",
    /**
     * Creates a shared secret used to sign and verify JWT tokens.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/extensions#create-extension-secret
     */
    CreateExtensionSecret = "https://api.twitch.tv/helix/extensions/jwt/secrets",
    /**
     * Sends a message to the specified broadcaster’s chat room.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/extensions#send-extension-chat-message
     */
    SendExtensionChatMessage = "https://api.twitch.tv/helix/extensions/chat",
    /**
     * Gets information about an extension.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extensions
     */
    GetExtensions = "https://api.twitch.tv/helix/extensions",
    /**
     * Gets information about a released extension.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/extensions#get-released-extensions
     */
    GetReleasedExtensions = "https://api.twitch.tv/helix/extensions/released",
    /**
     * Gets the list of Bits products that belongs to the extension.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/extensions#get-extension-bits-products
     */
    GetExtensionBitsProducts = "https://api.twitch.tv/helix/bits/extensions",
    /**
     * Adds or updates a Bits product that the extension created.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/extensions#update-extension-bits-product
     */
    UpdateExtensionBitsProduct = "https://api.twitch.tv/helix/bits/extensions",
    /**
     * Creates an EventSub subscription.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/eventsub#create-eventsub-subscription
     */
    CreateEventSubSubscription = "https://api.twitch.tv/helix/eventsub/subscriptions",
    /**
     * Deletes an EventSub subscription.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/eventsub#delete-eventsub-subscription
     */
    DeleteEventSubSubscription = "https://api.twitch.tv/helix/eventsub/subscriptions",
    /**
     * Gets a list of EventSub subscriptions that the client in the access token created.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/eventsub#get-eventsub-subscriptions
     */
    GetEventSubSubscriptions = "https://api.twitch.tv/helix/eventsub/subscriptions",
    /**
     * Gets information about all broadcasts on Twitch.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/games#get-top-games
     */
    GetTopGames = "https://api.twitch.tv/helix/games/top",
    /**
     * Gets information about specified categories or games.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/games#get-games
     */
    GetGames = "https://api.twitch.tv/helix/games",
    /**
     * Gets the broadcaster’s list of active goals.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/goals#get-creator-goals
     */
    GetCreatorGoals = "https://api.twitch.tv/helix/goals",
    /**
     * Gets the channel settings for configuration of the Guest Star feature for a particular host.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-channel-guest-star-settings
     */
    GetChannelGuestStarSettings = "https://api.twitch.tv/helix/guest_star/channel_settings",
    /**
     * Mutates the channel settings for configuration of the Guest Star feature for a particular host.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#update-channel-guest-star-settings
     */
    UpdateChannelGuestStarSettings = "https://api.twitch.tv/helix/guest_star/channel_settings",
    /**
     * Gets information about an ongoing Guest Star session for a particular channel.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-session
     */
    GetGuestStarSession = "https://api.twitch.tv/helix/guest_star/session",
    /**
     * Programmatically creates a Guest Star session on behalf of the broadcaster.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#create-guest-star-session
     */
    CreateGuestStarSession = "https://api.twitch.tv/helix/guest_star/session",
    /**
     * Programmatically ends a Guest Star session on behalf of the broadcaster.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#end-guest-star-session
     */
    EndGuestStarSession = "https://api.twitch.tv/helix/guest_star/session",
    /**
     * Provides the caller with a list of pending invites to a Guest Star session, including the invitee’s ready status
     * while joining the waiting room.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#get-guest-star-invites
     */
    GetGuestStarInvites = "https://api.twitch.tv/helix/guest_star/invites",
    /**
     * Sends an invitation to a specified guest on behalf of the broadcaster for a Guest Star session in progress.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#send-guest-star-invite
     */
    SendGuestStarInvite = "https://api.twitch.tv/helix/guest_star/invites",
    /**
     * Revokes a previously sent invite for a Guest Star session.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#delete-guest-star-invite
     */
    DeleteGuestStarInvite = "https://api.twitch.tv/helix/guest_star/invites",
    /**
     * Allows a previously invited user to be assigned a slot within the active Guest Star session,
     * once that guest has indicated they are ready to join.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#assign-guest-star-slot
     */
    AssignGuestStarSlot = "https://api.twitch.tv/helix/guest_star/slot",
    /**
     * Allows a user to update the assigned slot for a particular user within the active Guest Star session.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#update-guest-star-slot
     */
    UpdateGuestStarSlot = "https://api.twitch.tv/helix/guest_star/slot",
    /**
     * Allows a caller to remove a slot assignment from a user participating in an active Guest Star session.
     * This revokes their access to the session immediately and disables their access to publish
     * or subscribe to media within the session.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#delete-guest-star-slot
     */
    DeleteGuestStarSlot = "https://api.twitch.tv/helix/guest_star/slot",
    /**
     * Allows a user to update slot settings for a particular guest within a Guest Star session,
     * such as allowing the user to share audio or video within the call as a host.
     * These settings will be broadcasted to all subscribers which control their view of the guest in that slot.
     * One or more of the optional parameters to this API can be specified at any time.
     *
     * @remarks Currently in **beta**.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/guest-star#update-guest-star-slot-settings
     */
    UpdateGuestStarSlotSettings = "https://api.twitch.tv/helix/guest_star/slot_settings",
    /**
     * Get the status of a Hype Train for the specified broadcaster.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/hype-train#get-hype-train-status
     */
    GetHypeTrainStatus = "https://api.twitch.tv/helix/hypetrain/status",
    /**
     * Checks whether AutoMod would flag the specified message for review.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#check-automod-status
     */
    CheckAutoModStatus = "https://api.twitch.tv/helix/moderation/enforcements/status",
    /**
     * Allow or deny the message that AutoMod flagged for review.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#manage-held-automod-messages
     */
    ManageHeldAutoModMessages = "https://api.twitch.tv/helix/moderation/automod/message",
    /**
     * Gets the broadcaster’s AutoMod settings.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-automod-settings
     */
    GetAutoModSettings = "https://api.twitch.tv/helix/moderation/automod/settings",
    /**
     * Updates the broadcaster’s AutoMod settings.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/moderation#update-automod-settings
     */
    UpdateAutoModSettings = "https://api.twitch.tv/helix/moderation/automod/settings",
    /**
     * Gets all users that the broadcaster banned or put in a timeout.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-banned-users
     */
    GetBannedUsers = "https://api.twitch.tv/helix/moderation/banned",
    /**
     * Bans a user from participating in the specified broadcaster’s chat room or puts them in a timeout.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#ban-user
     */
    BanUser = "https://api.twitch.tv/helix/moderation/bans",
    /**
     * Removes the ban or timeout that was placed on the specified user.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/moderation#unban-user
     */
    UnbanUser = "https://api.twitch.tv/helix/moderation/bans",
    /**
     * Gets a list of unban requests for a broadcaster’s channel.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-unban-requests
     */
    GetUnbanRequests = "https://api.twitch.tv/helix/moderation/unban_requests",
    /**
     * Resolves an unban request by approving or denying it.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/moderation#resolve-unban-requests
     */
    ResolveUnbanRequest = "https://api.twitch.tv/helix/moderation/unban_requests",
    /**
     * Gets the broadcaster’s list of non-private, blocked words or phrases.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-blocked-terms
     */
    GetBlockedTerms = "https://api.twitch.tv/helix/moderation/blocked_terms",
    /**
     * Adds a word or phrase to the broadcaster’s list of blocked terms.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#add-blocked-term
     */
    AddBlockedTerm = "https://api.twitch.tv/helix/moderation/blocked_terms",
    /**
     * Removes the word or phrase from the broadcaster’s list of blocked terms.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-blocked-term
     */
    RemoveBlockedTerm = "https://api.twitch.tv/helix/moderation/blocked_terms",
    /**
     * Removes a single chat message or all chat messages from the broadcaster’s chat room.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/moderation#delete-chat-messages
     */
    DeleteChatMessages = "https://api.twitch.tv/helix/moderation/chat",
    /**
     * Gets a list of channels that the specified user has moderator privileges in.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-moderated-channels
     */
    GetModeratedChannels = "https://api.twitch.tv/helix/moderation/channels",
    /**
     * Gets all users allowed to moderate the broadcaster’s chat room.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-moderators
     */
    GetModerators = "https://api.twitch.tv/helix/moderation/moderators",
    /**
     * Adds a moderator to the broadcaster’s chat room.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#add-channel-moderator
     */
    AddChannelModerator = "https://api.twitch.tv/helix/moderation/moderators",
    /**
     * Removes a moderator from the broadcaster’s chat room.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-channel-moderator
     */
    RemoveChannelModerator = "https://api.twitch.tv/helix/moderation/moderators",
    /**
     * Gets a list of the broadcaster’s VIPs.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-vips
     */
    GetVIPs = "https://api.twitch.tv/helix/channels/vips",
    /**
     * Adds the specified user as a VIP in the broadcaster’s channel.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#add-channel-vip
     */
    AddChannelVIP = "https://api.twitch.tv/helix/channels/vips",
    /**
     * Removes the specified user as a VIP in the broadcaster’s channel.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-channel-vip
     */
    RemoveChannelVIP = "https://api.twitch.tv/helix/channels/vips",
    /**
     * Activates or deactivates the broadcaster’s Shield Mode.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/moderation#update-shield-mode-status
     */
    UpdateShieldModeStatus = "https://api.twitch.tv/helix/moderation/shield_mode",
    /**
     * Gets the broadcaster’s Shield Mode activation status.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/moderation#get-shield-mode-status
     */
    GetShieldModeStatus = "https://api.twitch.tv/helix/moderation/shield_mode",
    /**
     * Warns a user in the specified broadcaster’s chat room, preventing them from chat interaction
     * until the warning is acknowledged.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#warn-chat-user
     */
    WarnChatUser = "https://api.twitch.tv/helix/moderation/warnings",
    /**
     * Adds a suspicious user status to a chatter on the broadcaster’s channel.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/moderation#add-suspicious-status-to-chat-user
     */
    AddSuspiciousStatusToChatUser = "https://api.twitch.tv/helix/moderation/suspicious_users",
    /**
     * Remove a suspicious user status from a chatter on broadcaster’s channel.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/moderation#remove-suspicious-status-from-chat-user
     */
    RemoveSuspiciousStatusFromChatUser = "https://api.twitch.tv/helix/moderation/suspicious_users",
    /**
     * Gets a list of polls that the broadcaster created.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/polls#get-polls
     */
    GetPolls = "https://api.twitch.tv/helix/polls",
    /**
     * Creates a poll that viewers in the broadcaster’s channel can vote on.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/polls#create-poll
     */
    CreatePoll = "https://api.twitch.tv/helix/polls",
    /**
     * Ends an active poll.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/polls#end-poll
     */
    EndPoll = "https://api.twitch.tv/helix/polls",
    /**
     * Gets a list of Channel Points Predictions that the broadcaster created.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/predictions#get-predictions
     */
    GetPredictions = "https://api.twitch.tv/helix/predictions",
    /**
     * Creates a Channel Points Prediction.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/predictions#create-prediction
     */
    CreatePrediction = "https://api.twitch.tv/helix/predictions",
    /**
     * Locks, resolves, or cancels a Channel Points Prediction.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/predictions#end-prediction
     */
    EndPrediction = "https://api.twitch.tv/helix/predictions",
    /**
     * Raid another channel by sending the broadcaster’s viewers to the targeted channel.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/raids#start-a-raid
     */
    StartRaid = "https://api.twitch.tv/helix/raids",
    /**
     * Cancel a pending raid.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/raids#cancel-a-raid
     */
    CancelRaid = "https://api.twitch.tv/helix/raids",
    /**
     * Gets the broadcaster’s streaming schedule.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-stream-schedule
     */
    GetChannelStreamSchedule = "https://api.twitch.tv/helix/schedule",
    /**
     * Gets the broadcaster’s streaming schedule as an iCalendar.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/schedule#get-channel-icalendar
     */
    GetChanneliCalendar = "https://api.twitch.tv/helix/schedule/icalendar",
    /**
     * Updates the broadcaster’s schedule settings, such as scheduling a vacation.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/schedule#update-channel-stream-schedule
     */
    UpdateChannelStreamSchedule = "https://api.twitch.tv/helix/schedule/settings",
    /**
     * Adds a single or recurring broadcast to the broadcaster’s streaming schedule.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/schedule#create-channel-stream-schedule-segment
     */
    CreateChannelStreamScheduleSegment = "https://api.twitch.tv/helix/schedule/segment",
    /**
     * Updates a scheduled broadcast segment.
     *
     * @httpMethod PATCH
     * @see https://dev.twitch.tv/docs/api/reference/schedule#update-channel-stream-schedule-segment
     */
    UpdateChannelStreamScheduleSegment = "https://api.twitch.tv/helix/schedule/segment",
    /**
     * Removes a broadcast segment from the broadcaster’s streaming schedule.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/schedule#delete-channel-stream-schedule-segment
     */
    DeleteChannelStreamScheduleSegment = "https://api.twitch.tv/helix/schedule/segment",
    /**
     * Gets the games or categories that match the specified query.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/search#search-categories
     */
    SearchCategories = "https://api.twitch.tv/helix/search/categories",
    /**
     * Gets the channels that match the specified query and have streamed content within the past 6 months.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/search#search-channels
     */
    SearchChannels = "https://api.twitch.tv/helix/search/channels",
    /**
     * Gets the channel’s stream key.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-key
     */
    GetStreamKey = "https://api.twitch.tv/helix/streams/key",
    /**
     * Gets a list of all streams.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/streams#get-streams
     */
    GetStreams = "https://api.twitch.tv/helix/streams",
    /**
     * Gets the list of broadcasters that the user follows and that are streaming live.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/streams#get-followed-streams
     */
    GetFollowedStreams = "https://api.twitch.tv/helix/streams/followed",
    /**
     * Adds a marker to a live stream.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/streams#create-stream-marker
     */
    CreateStreamMarker = "https://api.twitch.tv/helix/streams/markers",
    /**
     * Gets a list of markers from the user’s most recent stream or from the specified VOD/video.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/streams#get-stream-markers
     */
    GetStreamMarkers = "https://api.twitch.tv/helix/streams/markers",
    /**
     * Gets a list of users that subscribe to the specified broadcaster.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/subscriptions#get-broadcaster-subscriptions
     */
    GetBroadcasterSubscriptions = "https://api.twitch.tv/helix/subscriptions",
    /**
     * Checks whether the user subscribes to the broadcaster’s channel.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/subscriptions#check-user-subscription
     */
    CheckUserSubscription = "https://api.twitch.tv/helix/subscriptions/user",
    /**
     * Gets the list of Twitch teams that the broadcaster is a member of.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/teams#get-channel-teams
     */
    GetChannelTeams = "https://api.twitch.tv/helix/teams/channel",
    /**
     * Gets information about the specified Twitch team.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/teams#get-teams
     */
    GetTeams = "https://api.twitch.tv/helix/teams",
    /**
     * Gets information about one or more users.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/users#get-users
     */
    GetUsers = "https://api.twitch.tv/helix/users",
    /**
     * Updates the specified user’s information.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/users#update-user
     */
    UpdateUser = "https://api.twitch.tv/helix/users",
    /**
     * Gets the authorization scopes that the specified user has granted the application.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/users#get-authorization-by-user
     */
    GetAuthorizationByUser = "https://api.twitch.tv/helix/authorization/users",
    /**
     * Gets the list of users that the broadcaster has blocked.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/users#get-user-block-list
     */
    GetUserBlockList = "https://api.twitch.tv/helix/users/blocks",
    /**
     * Blocks the specified user from interacting with or having contact with the broadcaster.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/users#block-user
     */
    BlockUser = "https://api.twitch.tv/helix/users/blocks",
    /**
     * Removes the user from the broadcaster’s list of blocked users.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/users#unblock-user
     */
    UnblockUser = "https://api.twitch.tv/helix/users/blocks",
    /**
     * Gets a list of all extensions (both active and inactive) that the broadcaster has installed.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/users#get-user-extensions
     */
    GetUserExtensions = "https://api.twitch.tv/helix/users/extensions/list",
    /**
     * Gets the active extensions that the broadcaster has installed for each configuration.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/users#get-user-active-extensions
     */
    GetUserActiveExtensions = "https://api.twitch.tv/helix/users/extensions",
    /**
     * Updates an installed extension’s information.
     *
     * @httpMethod PUT
     * @see https://dev.twitch.tv/docs/api/reference/users#update-user-extensions
     */
    UpdateUserExtensions = "https://api.twitch.tv/helix/users/extensions",
    /**
     * Gets information about one or more published videos.
     *
     * @httpMethod GET
     * @see https://dev.twitch.tv/docs/api/reference/videos#get-videos
     */
    GetVideos = "https://api.twitch.tv/helix/videos",
    /**
     * Deletes one or more videos.
     *
     * @httpMethod DELETE
     * @see https://dev.twitch.tv/docs/api/reference/videos#delete-videos
     */
    DeleteVideos = "https://api.twitch.tv/helix/videos",
    /**
     * Sends a whisper message to the specified user.
     *
     * @httpMethod POST
     * @see https://dev.twitch.tv/docs/api/reference/whispers#send-whisper
     */
    SendWhisper = "https://api.twitch.tv/helix/whispers",
}
