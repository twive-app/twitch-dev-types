/**
 * The scopes that a user access token can be granted.
 *
 * @remarks Set the *scope* query parameter of the authorization request to a space-delimited, URL-encoded list of these
 * scopes.
 * Request only the scopes that the APIs your app calls require; otherwise, Twitch may suspend your app's access to the
 * Twitch API.
 * App access tokens don't use scopes.
 *
 * @see https://dev.twitch.tv/docs/authentication/scopes
 */
export enum AccessTokenScopes {
    /**
     * View analytics data for the Twitch Extensions owned by the authenticated account.
     *
     * @remarks Twitch API: Get Extension Analytics.
     */
    AnalyticsReadExtensions = "analytics:read:extensions",
    /**
     * View analytics data for the games owned by the authenticated account.
     *
     * @remarks Twitch API: Get Game Analytics.
     */
    AnalyticsReadGames = "analytics:read:games",
    /**
     * View Bits-related products and redemptions for a channel.
     *
     * @remarks Twitch API: Get Custom Power-up, Get Bits Leaderboard.
     * EventSub: Channel Bits Use, Channel Cheer, Channel Custom Power-ups Redemption Add.
     */
    BitsRead = "bits:read",
    /**
     * Joins your channel's chatroom as a bot user, and perform chat-related actions as that user.
     *
     * @remarks Twitch API: Send Chat Announcement, Send Chat Message, Get Pinned Chat Message, Pin Chat Message, Update
     * Pinned Chat Message, Unpin Chat Message, Send a Shoutout.
     * EventSub: Channel Chat Settings Update, Channel Chat Clear, Channel Chat Clear User Messages, Channel Chat
     * Message, Channel Chat Message Delete, Channel Chat Notification, Channel Chat User Message Hold, Channel Chat
     * User Message Update.
     */
    ChannelBot = "channel:bot",
    /**
     * Run commercials on a channel.
     *
     * @remarks Twitch API: Start Commercial.
     */
    ChannelEditCommercial = "channel:edit:commercial",
    /**
     * Manage ads schedule on a channel.
     *
     * @remarks Twitch API: Snooze Next Ad.
     */
    ChannelManageAds = "channel:manage:ads",
    /**
     * Manage a channel's broadcast configuration, including updating channel configuration and managing stream markers
     * and stream tags.
     *
     * @remarks Twitch API: Modify Channel Information, Get Stream Markers, Create Stream Marker.
     */
    ChannelManageBroadcast = "channel:manage:broadcast",
    /**
     * Manage Clips for a channel.
     *
     * @remarks Twitch API: Get Clips Download, Create Clip From VOD.
     */
    ChannelManageClips = "channel:manage:clips",
    /**
     * Manage a channel's Extension configuration, including activating Extensions.
     *
     * @remarks Twitch API: Update User Extensions, Get User Extensions.
     */
    ChannelManageExtensions = "channel:manage:extensions",
    /**
     * Manage Guest Star for your channel.
     *
     * @remarks Twitch API: Get Channel Guest Star Settings, Update Channel Guest Star Settings, Get Guest Star Invites,
     * Send Guest Star Invite, Delete Guest Star Invite, Get Guest Star Session, Create Guest Star Session, End Guest
     * Star Session, Assign Guest Star Slot, Update Guest Star Slot, Delete Guest Star Slot, Update Guest Star Slot
     * Settings.
     * EventSub: Channel Guest Star Guest Update, Channel Guest Star Session Begin, Channel Guest Star Session End,
     * Channel Guest Star Settings Update.
     */
    ChannelManageGuestStar = "channel:manage:guest_star",
    /**
     * Add or remove the moderator role from users in your channel.
     *
     * @remarks Twitch API: Get Moderators, Add Channel Moderator, Remove Channel Moderator.
     */
    ChannelManageModerators = "channel:manage:moderators",
    /**
     * Manage a channel's polls.
     *
     * @remarks Twitch API: Get Polls, Create Poll, End Poll.
     * EventSub: Channel Poll Begin, Channel Poll End, Channel Poll Progress.
     */
    ChannelManagePolls = "channel:manage:polls",
    /**
     * Manage Custom Power-ups on a channel.
     *
     * @remarks Twitch API: Create Custom Power-up, Update Custom Power-up, Delete Custom Power-up, Get Custom Power-up.
     * EventSub: Channel Custom Power-ups Redemption Add.
     */
    ChannelManagePowerUps = "channel:manage:power_ups",
    /**
     * Manage a channel's Channel Points Predictions.
     *
     * @remarks Twitch API: Get Predictions, Create Prediction, End Prediction.
     * EventSub: Channel Prediction Begin, Channel Prediction End, Channel Prediction Lock, Channel Prediction Progress.
     */
    ChannelManagePredictions = "channel:manage:predictions",
    /**
     * Manage a channel raiding another channel.
     *
     * @remarks Twitch API: Start a raid, Cancel a raid.
     */
    ChannelManageRaids = "channel:manage:raids",
    /**
     * Manage Channel Points custom rewards and their redemptions on a channel.
     *
     * @remarks Twitch API: Get Custom Reward, Create Custom Rewards, Update Custom Reward, Delete Custom Reward, Get
     * Custom Reward Redemption, Update Redemption Status.
     * EventSub: Channel Points Automatic Reward Redemption Add, Channel Points Automatic Reward Redemption Add V2,
     * Channel Points Custom Reward Redemption Add, Channel Points Custom Reward Redemption Update, Channel Points
     * Custom Reward Add, Channel Points Custom Reward Remove, Channel Points Custom Reward Update.
     */
    ChannelManageRedemptions = "channel:manage:redemptions",
    /**
     * Manage a channel's stream schedule.
     *
     * @remarks Twitch API: Create Channel Stream Schedule Segment, Update Channel Stream Schedule Segment, Delete
     * Channel Stream Schedule Segment, Update Channel Stream Schedule.
     */
    ChannelManageSchedule = "channel:manage:schedule",
    /**
     * Manage a channel's videos, including deleting videos.
     *
     * @remarks Twitch API: Delete Videos.
     */
    ChannelManageVideos = "channel:manage:videos",
    /**
     * Add or remove the VIP role from users in your channel.
     *
     * @remarks Twitch API: Get VIPs, Add Channel VIP, Remove Channel VIP.
     * EventSub: Channel VIP Add, Channel VIP Remove.
     */
    ChannelManageVIPs = "channel:manage:vips",
    /**
     * Perform moderation actions in a channel.
     *
     * @remarks EventSub: Channel Ban, Channel Unban.
     */
    ChannelModerate = "channel:moderate",
    /**
     * Read the ads schedule and details on your channel.
     *
     * @remarks Twitch API: Get Ad Schedule.
     * EventSub: Channel Ad Break Begin.
     */
    ChannelReadAds = "channel:read:ads",
    /**
     * Read charity campaign details and user donations on your channel.
     *
     * @remarks Twitch API: Get Charity Campaign, Get Charity Campaign Donations.
     * EventSub: Charity Donation, Charity Campaign Progress, Charity Campaign Start, Charity Campaign Stop.
     */
    ChannelReadCharity = "channel:read:charity",
    /**
     * View a list of users with the editor role for a channel.
     *
     * @remarks Twitch API: Get Channel Editors.
     */
    ChannelReadEditors = "channel:read:editors",
    /**
     * View Creator Goals for a channel.
     *
     * @remarks Twitch API: Get Creator Goals.
     * EventSub: Goal Begin, Goal End, Goal Progress.
     */
    ChannelReadGoals = "channel:read:goals",
    /**
     * Read Guest Star details for your channel.
     *
     * @remarks Twitch API: Get Channel Guest Star Settings, Get Guest Star Invites, Get Guest Star Session.
     * EventSub: Channel Guest Star Guest Update, Channel Guest Star Session Begin, Channel Guest Star Session End,
     * Channel Guest Star Settings Update.
     */
    ChannelReadGuestStar = "channel:read:guest_star",
    /**
     * View Hype Train information for a channel.
     *
     * @remarks Twitch API: Get Hype Train Status.
     * EventSub: Hype Train Begin, Hype Train End, Hype Train Progress.
     */
    ChannelReadHypeTrain = "channel:read:hype_train",
    /**
     * View a channel's polls.
     *
     * @remarks Twitch API: Get Polls.
     * EventSub: Channel Poll Begin, Channel Poll End, Channel Poll Progress.
     */
    ChannelReadPolls = "channel:read:polls",
    /**
     * View a channel's Channel Points Predictions.
     *
     * @remarks Twitch API: Get Predictions.
     * EventSub: Channel Prediction Begin, Channel Prediction End, Channel Prediction Lock, Channel Prediction Progress.
     */
    ChannelReadPredictions = "channel:read:predictions",
    /**
     * View Channel Points custom rewards and their redemptions on a channel.
     *
     * @remarks Twitch API: Get Custom Reward, Get Custom Reward Redemption.
     * EventSub: Channel Points Automatic Reward Redemption Add, Channel Points Automatic Reward Redemption Add V2,
     * Channel Points Custom Reward Redemption Add, Channel Points Custom Reward Redemption Update, Channel Points
     * Custom Reward Add, Channel Points Custom Reward Remove, Channel Points Custom Reward Update.
     */
    ChannelReadRedemptions = "channel:read:redemptions",
    /**
     * View an authorized user's stream key.
     *
     * @remarks Twitch API: Get Stream Key.
     */
    ChannelReadStreamKey = "channel:read:stream_key",
    /**
     * View a list of all subscribers to a channel and check if a user is subscribed to a channel.
     *
     * @remarks Twitch API: Get Broadcaster Subscriptions.
     * EventSub: Channel Subscribe, Channel Subscription End, Channel Subscription Gift, Channel Subscription Message.
     */
    ChannelReadSubscriptions = "channel:read:subscriptions",
    /**
     * Read the list of VIPs in your channel.
     *
     * @remarks Twitch API: Get VIPs.
     * EventSub: Channel VIP Add, Channel VIP Remove.
     */
    ChannelReadVIPs = "channel:read:vips",
    /**
     * Manage Clips for a channel.
     *
     * @remarks Twitch API: Create Clip.
     */
    ClipsEdit = "clips:edit",
    /**
     * Manage Clips as an editor.
     *
     * @remarks Twitch API: Get Clips Download, Create Clip From VOD.
     */
    EditorManageClips = "editor:manage:clips",
    /**
     * View a channel's moderation data including Moderators, Bans, Timeouts, and Automod settings.
     *
     * @remarks Twitch API: Get Banned Users, Check AutoMod Status, Get Moderators.
     * EventSub: Channel Moderator Add, Channel Moderator Remove.
     */
    ModerationRead = "moderation:read",
    /**
     * Send announcements in channels where you have the moderator role.
     *
     * @remarks Twitch API: Send Chat Announcement.
     */
    ModeratorManageAnnouncements = "moderator:manage:announcements",
    /**
     * Manage messages held for review by AutoMod in channels where you are a moderator.
     *
     * @remarks Twitch API: Manage Held AutoMod Messages.
     * EventSub: AutoMod Message Hold, AutoMod Message Hold V2, AutoMod Message Update, AutoMod Message Update V2,
     * AutoMod Terms Update.
     */
    ModeratorManageAutomod = "moderator:manage:automod",
    /**
     * Manage a broadcaster's AutoMod settings.
     *
     * @remarks Twitch API: Get AutoMod Settings, Update AutoMod Settings.
     */
    ModeratorManageAutomodSettings = "moderator:manage:automod_settings",
    /**
     * Ban and unban users.
     *
     * @remarks Twitch API: Get Banned Users, Ban User, Unban User.
     * EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorManageBannedUsers = "moderator:manage:banned_users",
    /**
     * Manage a broadcaster's list of blocked terms.
     *
     * @remarks Twitch API: Get Blocked Terms, Add Blocked Term, Remove Blocked Term.
     * EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorManageBlockedTerms = "moderator:manage:blocked_terms",
    /**
     * Delete chat messages in channels where you have the moderator role and manage pinned chat messages.
     *
     * @remarks Twitch API: Get Pinned Chat Message, Pin Chat Message, Update Pinned Chat Message, Unpin Chat Message,
     * Delete Chat Messages.
     * EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorManageChatMessages = "moderator:manage:chat_messages",
    /**
     * Manage a broadcaster's chat room settings.
     *
     * @remarks Twitch API: Update Chat Settings.
     * EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorManageChatSettings = "moderator:manage:chat_settings",
    /**
     * Manage Guest Star for channels where you are a Guest Star moderator.
     *
     * @remarks Twitch API: Get Channel Guest Star Settings, Get Guest Star Invites, Send Guest Star Invite, Delete
     * Guest Star Invite, Get Guest Star Session, Assign Guest Star Slot, Update Guest Star Slot, Delete Guest Star
     * Slot, Update Guest Star Slot Settings.
     * EventSub: Channel Guest Star Guest Update, Channel Guest Star Session Begin, Channel Guest Star Session End,
     * Channel Guest Star Settings Update.
     */
    ModeratorManageGuestStar = "moderator:manage:guest_star",
    /**
     * Manage a broadcaster's Shield Mode status.
     *
     * @remarks Twitch API: Get Shield Mode Status, Update Shield Mode Status.
     * EventSub: Shield Mode Begin, Shield Mode End.
     */
    ModeratorManageShieldMode = "moderator:manage:shield_mode",
    /**
     * Manage a broadcaster's shoutouts.
     *
     * @remarks Twitch API: Send a Shoutout.
     * EventSub: Shoutout Create, Shoutout Received.
     */
    ModeratorManageShoutouts = "moderator:manage:shoutouts",
    /**
     * Manage suspicious user statuses in channels where the user has the moderator role.
     *
     * @remarks Twitch API: Add Suspicious Status to Chat User, Remove Suspicious Status From Chat User.
     */
    ModeratorManageSuspiciousUsers = "moderator:manage:suspicious_users",
    /**
     * Manage a broadcaster's unban requests.
     *
     * @remarks Twitch API: Get Unban Requests, Resolve Unban Requests.
     * EventSub: Channel Moderate, Channel Moderate V2, Channel Unban Request Create, Channel Unban Request Resolve.
     */
    ModeratorManageUnbanRequests = "moderator:manage:unban_requests",
    /**
     * Warn users in channels where you have the moderator role.
     *
     * @remarks Twitch API: Warn Chat User.
     * EventSub: Channel Moderate V2, Channel Warning Acknowledgement, Channel Warning Send.
     */
    ModeratorManageWarnings = "moderator:manage:warnings",
    /**
     * View a broadcaster's AutoMod settings.
     *
     * @remarks Twitch API: Get AutoMod Settings.
     * EventSub: AutoMod Settings Update.
     */
    ModeratorReadAutomodSettings = "moderator:read:automod_settings",
    /**
     * Read the list of bans or unbans in channels where you have the moderator role.
     *
     * @remarks EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorReadBannedUsers = "moderator:read:banned_users",
    /**
     * View a broadcaster's list of blocked terms.
     *
     * @remarks Twitch API: Get Blocked Terms.
     * EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorReadBlockedTerms = "moderator:read:blocked_terms",
    /**
     * Read deleted chat messages in channels where you have the moderator role and get pinned chat messages.
     *
     * @remarks Twitch API: Get Pinned Chat Message.
     * EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorReadChatMessages = "moderator:read:chat_messages",
    /**
     * View a broadcaster's chat room settings.
     *
     * @remarks EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorReadChatSettings = "moderator:read:chat_settings",
    /**
     * View the chatters in a broadcaster's chat room.
     *
     * @remarks Twitch API: Get Chatters.
     */
    ModeratorReadChatters = "moderator:read:chatters",
    /**
     * Read the followers of a broadcaster.
     *
     * @remarks Twitch API: Get Channel Followers.
     * EventSub: Channel Follow.
     */
    ModeratorReadFollowers = "moderator:read:followers",
    /**
     * Read Guest Star details for channels where you are a Guest Star moderator.
     *
     * @remarks Twitch API: Get Channel Guest Star Settings, Get Guest Star Invites, Get Guest Star Session.
     * EventSub: Channel Guest Star Guest Update, Channel Guest Star Session Begin, Channel Guest Star Session End,
     * Channel Guest Star Settings Update.
     */
    ModeratorReadGuestStar = "moderator:read:guest_star",
    /**
     * Read the list of moderators in channels where you have the moderator role.
     *
     * @remarks EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorReadModerators = "moderator:read:moderators",
    /**
     * View a broadcaster's Shield Mode status.
     *
     * @remarks Twitch API: Get Shield Mode Status.
     * EventSub: Shield Mode Begin, Shield Mode End.
     */
    ModeratorReadShieldMode = "moderator:read:shield_mode",
    /**
     * View a broadcaster's shoutouts.
     *
     * @remarks EventSub: Shoutout Create, Shoutout Received.
     */
    ModeratorReadShoutouts = "moderator:read:shoutouts",
    /**
     * Read chat messages from suspicious users and see users flagged as suspicious in channels where the user has the
     * moderator role.
     *
     * @remarks EventSub: Channel Suspicious User Message, Channel Suspicious User Update.
     */
    ModeratorReadSuspiciousUsers = "moderator:read:suspicious_users",
    /**
     * View a broadcaster's unban requests.
     *
     * @remarks Twitch API: Get Unban Requests.
     * EventSub: Channel Moderate, Channel Moderate V2, Channel Unban Request Create, Channel Unban Request Resolve.
     */
    ModeratorReadUnbanRequests = "moderator:read:unban_requests",
    /**
     * Read the list of VIPs in channels where you have the moderator role.
     *
     * @remarks EventSub: Channel Moderate, Channel Moderate V2.
     */
    ModeratorReadVIPs = "moderator:read:vips",
    /**
     * Read warnings in channels where you have the moderator role.
     *
     * @remarks EventSub: Channel Moderate V2, Channel Warning Acknowledgement, Channel Warning Send.
     */
    ModeratorReadWarnings = "moderator:read:warnings",
    /**
     * Join a specified chat channel as your user and appear as a bot, and perform chat-related actions as your user.
     *
     * @remarks Twitch API: Send Chat Announcement, Send Chat Message, Get Pinned Chat Message, Pin Chat Message, Update
     * Pinned Chat Message, Unpin Chat Message, Send a Shoutout, Ban User, Unban User.
     * EventSub: Channel Chat Settings Update, Channel Chat Clear, Channel Chat Clear User Messages, Channel Chat
     * Message, Channel Chat Message Delete, Channel Chat Notification, Channel Chat User Message Hold, Channel Chat
     * User Message Update.
     */
    UserBot = "user:bot",
    /**
     * Manage a user object.
     *
     * @remarks Twitch API: Update User.
     */
    UserEdit = "user:edit",
    /**
     * View and edit a user's broadcasting configuration, including Extension configurations.
     *
     * @remarks Twitch API: Modify Channel Information, Create Stream Marker, Update User Extensions, Get User
     * Extensions.
     */
    UserEditBroadcast = "user:edit:broadcast",
    /**
     * Manage the block list of a user.
     *
     * @remarks Twitch API: Get User Block List, Block User, Unblock User.
     */
    UserManageBlockedUsers = "user:manage:blocked_users",
    /**
     * Update the color used for the user's name in chat.
     *
     * @remarks Twitch API: Update User Chat Color.
     */
    UserManageChatColor = "user:manage:chat_color",
    /**
     * Receive whispers sent to your user, and send whispers on your user's behalf.
     *
     * @remarks Twitch API: Send Whisper.
     * EventSub: Whisper Received.
     */
    UserManageWhispers = "user:manage:whispers",
    /**
     * View the block list of a user.
     *
     * @remarks Twitch API: Get User Block List.
     */
    UserReadBlockedUsers = "user:read:blocked_users",
    /**
     * View a user's broadcasting configuration, including Extension configurations.
     *
     * @remarks Twitch API: Get Stream Markers, Get User Extensions.
     */
    UserReadBroadcast = "user:read:broadcast",
    /**
     * Receive chatroom messages and informational notifications relating to a channel's chatroom.
     *
     * @remarks EventSub: Channel Chat Settings Update, Channel Chat Clear, Channel Chat Clear User Messages, Channel
     * Chat Message, Channel Chat Message Delete, Channel Chat Notification, Channel Chat User Message Hold, Channel
     * Chat User Message Update.
     */
    UserReadChat = "user:read:chat",
    /**
     * View a user's email address.
     */
    UserReadEmail = "user:read:email",
    /**
     * View emotes available to a user.
     *
     * @remarks Twitch API: Get User Emotes.
     */
    UserReadEmotes = "user:read:emotes",
    /**
     * View the list of channels a user follows.
     *
     * @remarks Twitch API: Get Followed Channels, Get Followed Streams.
     */
    UserReadFollows = "user:read:follows",
    /**
     * Read the list of channels you have moderator privileges in.
     *
     * @remarks Twitch API: Get Moderated Channels.
     */
    UserReadModeratedChannels = "user:read:moderated_channels",
    /**
     * View if an authorized user is subscribed to specific channels.
     *
     * @remarks Twitch API: Check User Subscription.
     */
    UserReadSubscriptions = "user:read:subscriptions",
    /**
     * Receive whispers sent to your user.
     *
     * @remarks EventSub: Whisper Received.
     */
    UserReadWhispers = "user:read:whispers",
    /**
     * Send chat messages to a chatroom.
     *
     * @remarks Twitch API: Send Chat Message.
     */
    UserWriteChat = "user:write:chat",
    /**
     * Send chat messages to a chatroom using an IRC connection.
     *
     * @remarks Used by Twitch IRC.
     *
     * @see https://dev.twitch.tv/docs/authentication/scopes#irc-chat-scopes
     */
    ChatEdit = "chat:edit",
    /**
     * View chat messages sent in a chatroom using an IRC connection.
     *
     * @remarks Used by Twitch IRC.
     *
     * @see https://dev.twitch.tv/docs/authentication/scopes#irc-chat-scopes
     */
    ChatRead = "chat:read",
    /**
     * Get an ID token and the user's claims through OpenID Connect (OIDC).
     *
     * @remarks Required if the *response_type* of the authorization request includes `id_token` or if you request non-default claims.
     *
     * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oidc
     */
    OpenID = "openid",
}
