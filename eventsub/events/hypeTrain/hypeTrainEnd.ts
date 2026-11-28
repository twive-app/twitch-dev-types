import type {EventBroadcaster} from "../common";
import type {HypeTrainTopContribution} from "./common";
import type {HypeTrainType} from "./hypeTrainBegin";

/**
 * The `channel.hype_train.end` subscription type sends a notification when a Hype Train ends on the specified channel.
 *
 * @see https://dev.twitch.tv/docs/eventsub/reference/hype-train#channel-hype-train-end
 */
export interface HypeTrainEndEvent extends EventBroadcaster {
    /**
     * The Hype Train ID.
     */
    id: string;
    /**
     * The requested broadcaster ID.
     */
    broadcaster_user_id: string;
    /**
     * The requested broadcaster login.
     */
    broadcaster_user_login: string;
    /**
     * The requested broadcaster display name.
     */
    broadcaster_user_name: string;
    /**
     * Total points contributed to the Hype Train.
     */
    total: number;
    /**
     * The top contributor for each contribution type, with at most one **bits** entry and one **subscription** entry.
     *
     * @remarks The top contributor of a type is the user who used the most Bits, or who bought or gifted the most
     * subscriptions whatever their tier.
     * Anonymous contributions aren't listed, so the array may be empty.
     * For a shared Hype Train, the array is computed separately for each broadcaster, so it can differ between their
     * notifications.
     */
    top_contributions: HypeTrainTopContribution[];
    /**
     * The current level of the Hype Train.
     */
    level: number;
    /**
     * Non-null for a shared Hype Train.
     *
     * @remarks The broadcasters whose channels have contributed to the shared Hype Train, in no particular order,
     * including broadcasters who have since left the shared chat.
     * A broadcaster in the shared chat whose channel hasn't had any contributions isn't listed, even in that
     * broadcaster's own notification.
     */
    shared_train_participants: EventBroadcaster[]|null;
    /**
     * The time when the Hype Train started.
     */
    started_at: string;
    /**
     * The time when the Hype Train cooldown ends so that the next Hype Train can start.
     */
    cooldown_ends_at: string;
    /**
     * The time when the Hype Train ended.
     */
    ended_at: string;
    /**
     * The type of the Hype Train.
     */
    type: HypeTrainType;
    /**
     * Indicates if the Hype Train is shared.
     *
     * @remarks When **true**, `shared_train_participants` lists the broadcasters whose channels have contributed to it.
     */
    is_shared_train: boolean;
}
