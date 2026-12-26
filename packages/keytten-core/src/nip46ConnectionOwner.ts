import type { LoginLogger } from "./logger";
import type { LoginSessionStore } from "./loginSessionStore";
import type { Nip46Port } from "./loginSessionTypes";
import type { SessionAuthSnapshot } from "./session";

/**
 * The save of a NIP-46 login in progress. `before` is what was stored for the
 * account when it started: null for nothing, undefined when it could not be
 * read. `written` is what the save has put in its place, when that is known.
 */
type Nip46Save = { before: string | null | undefined; written?: string };

export interface Nip46ConnectionOwnerOptions {
    nip46: Nip46Port;
    storage: Storage;
    store: LoginSessionStore;
    /** Removes the account's saved session. It must not throw. */
    forgetSaved: (pubkey: string) => void;
    logger: Pick<LoginLogger, "error">;
}

/**
 * Whose the NIP-46 service's one connection is: the current session's, or
 * that of a login, restore or switch on its way. One on its way that is given
 * up loses the connection and what it saved, and the session gets its own
 * back when it needs it.
 */
export class Nip46ConnectionOwner {
    /**
     * The NIP-46 login, restore or switch that has the service's connection
     * but is not the session yet, as while it waits for a question or its
     * save. The current session has the connection only while this is null.
     */
    private taken: { pubkey: string; save?: Nip46Save } | null = null;
    /**
     * The session whose connection was taken by a login that was given up
     * after it connected. Its next signer request gets it back.
     */
    private sessionWithoutConnection: SessionAuthSnapshot | null = null;
    private returning: Promise<void> | null = null;

    constructor(private readonly options: Nip46ConnectionOwnerOptions) { }

    /** Whether something on its way has the connection, and not the current session. */
    get isTaken(): boolean {
        return this.taken !== null;
    }

    /**
     * Lets a NIP-46 login, restore or switch take the service's connection
     * only while it is the attempt in progress. It owns the connection from
     * that moment until it is the session, so a newer attempt takes it back
     * (`takeBack`), whenever it starts.
     */
    createClaim(isCurrent: () => boolean): { done: boolean; claim: (pubkey: string) => boolean } {
        const claimed = {
            done: false,
            claim: (pubkey: string): boolean => {
                if (!isCurrent()) return false;
                this.take(pubkey);
                claimed.done = true;
                return true;
            },
        };
        return claimed;
    }

    /** The connection belongs to a login of the account from now on. */
    take(pubkey: string): void {
        this.taken = { pubkey };
    }

    /** What had the connection is the session now. */
    release(): void {
        this.taken = null;
    }

    /** Saves the session of the login that has the connection, for the next reload. */
    async save(): Promise<void> {
        const { nip46, storage, logger } = this.options;
        const taken = this.taken;
        if (!taken) return;
        const save: Nip46Save = { before: this.readSaved(taken.pubkey) };
        taken.save = save;
        try {
            const saving = nip46.saveSession(storage, taken.pubkey);
            // Without a key to seal, it is already written.
            const now = this.readSaved(taken.pubkey);
            if (now && save.before !== undefined && now !== save.before) save.written = now;
            await saving;
        } catch (error) {
            // A full or blocked storage keeps the session for this page only.
            logger.error("nip46 session save failed", error);
        }
    }

    /**
     * Takes back a NIP-46 connection that is not the session's yet: closes it,
     * and cancels or removes the save of its login. It runs as the newer
     * attempt starts, so it never touches that attempt's connection or save.
     * What was saved for the account before is put back when its NIP-46
     * session is the one in use, on record or in the list, which needs it to
     * come back. What another tab saved or removed meanwhile stays that way.
     */
    takeBack(): void {
        const { nip46, storage, store, forgetSaved, logger } = this.options;
        if (!this.taken) return;
        const { pubkey, save } = this.taken;
        this.taken = null;
        const now = this.readSaved(pubkey);
        const isOwnSave = save?.written !== undefined && now === save.written;
        const saved = isOwnSave ? save.before : now;
        // A session in use that could not come back from storage keeps this
        // connection, which is for the same account. One that had something
        // saved until another tab removed it does not.
        if (saved == null && !save?.before && store.current.type === "nip46" && store.current.pubkey === pubkey) return;
        this.closeForSession();
        // Nothing was replaced, and no write is on its way.
        if (!save) return;

        const mustStay = store.mayKeep({ method: "nip46", pubkey });
        // What cannot be read could not be put back.
        if (mustStay && saved === undefined) return;
        // Also cancels a write that still waits for its key to be sealed.
        forgetSaved(pubkey);
        if (!mustStay || !saved) return;
        try {
            storage.setItem(nip46.storageKeys.nip46Session(pubkey), saved);
        } catch (error) {
            logger.error("nip46 session could not be put back", error);
        }
    }

    /**
     * For a service that does not ask the claim: a NIP-46 connection for
     * `pubkey` that finished after another attempt started. The service keeps
     * it, so it is closed unless it is the current session's own, or a newer
     * one has already taken its place. `before` is the session it started from.
     */
    dropLate(pubkey: string, before: SessionAuthSnapshot): void {
        const { current } = this.options.store;
        if (this.taken) return;
        if (current.type !== "nip46" || (current.pubkey !== pubkey && current === before)) this.closeForSession();
    }

    /** The signer of the current session, with its connection brought back first when it lost it. */
    async getSigner(pubkey: string): ReturnType<Nip46Port["getSignerForSession"]> {
        if (this.sessionWithoutConnection === this.options.store.current) {
            this.returning ??= this.bringBack(pubkey).finally(() => { this.returning = null; });
        }
        await this.returning;
        return this.options.nip46.getSignerForSession(pubkey);
    }

    /**
     * Gives the current NIP-46 session its connection back, from what is
     * saved for it, unless a newer attempt has taken the connection.
     */
    private async bringBack(pubkey: string): Promise<void> {
        const { nip46, storage, store, logger } = this.options;
        const session = store.current;
        const isWanted = () => store.current === session && this.taken === null;
        if (session.type !== "nip46" || session.pubkey !== pubkey || !isWanted()) return;
        try {
            const saved = await nip46.loadSavedSession(storage, pubkey);
            if (!isWanted() || saved?.userPubkey !== pubkey) return;
            this.sessionWithoutConnection = null;
            await nip46.restoreSessionInBackground(saved, { storage, pubkeyHex: pubkey }, { claim: isWanted });
        } catch (error) {
            // Not a failure when a login took the connection meanwhile.
            if (isWanted()) logger.error("nip46 connection could not be brought back", error);
            if (store.current === session) this.sessionWithoutConnection = session;
        }
    }

    /** Closes a connection that is not the session's. A NIP-46 session then has none. */
    private closeForSession(): void {
        const { nip46, store } = this.options;
        void nip46.disconnect();
        this.sessionWithoutConnection = store.current.type === "nip46" ? store.current : null;
    }

    /** The account's saved NIP-46 session as it is stored, null for none, or undefined when it cannot be read. */
    private readSaved(pubkey: string): string | null | undefined {
        const { nip46, storage } = this.options;
        try {
            return storage.getItem(nip46.storageKeys.nip46Session(pubkey));
        } catch {
            return undefined;
        }
    }
}
