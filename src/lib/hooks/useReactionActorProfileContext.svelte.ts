import { getContext, setContext } from "svelte";

/** Looks up the name and picture of a reactor whose avatar came on screen. */
export type RequestReactionActorProfile = (pubkey: string) => void;

const REACTION_ACTOR_PROFILE_KEY = Symbol("reaction-actor-profile");

export function setReactionActorProfileContext(request: RequestReactionActorProfile): void {
    setContext(REACTION_ACTOR_PROFILE_KEY, request);
}

export function useReactionActorProfileContext(): RequestReactionActorProfile | undefined {
    return getContext<RequestReactionActorProfile | undefined>(REACTION_ACTOR_PROFILE_KEY);
}
