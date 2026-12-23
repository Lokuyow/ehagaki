import { buildPostContentRenderModel, type PostContentRenderModel } from "./postContentPreview";
import type { ChannelContextState, NostrEvent } from "./types";

/** Card for a channel (kind 40) with its latest metadata (kind 41) in place of the event's own. */
export function buildChannelCardModel(
    event: Pick<NostrEvent, "id" | "tags">,
    channel: ChannelContextState,
    pictureCacheEligible: boolean,
): PostContentRenderModel {
    const model = buildPostContentRenderModel({
        kind: 40,
        eventId: event.id,
        sourceContent: JSON.stringify({ name: channel.name, about: channel.about, picture: channel.picture, relays: channel.channelRelays }),
        tags: event.tags,
    });
    return { ...model, metadata: model.metadata && { ...model.metadata, eventId: channel.eventId, pictureCacheEligible } };
}
