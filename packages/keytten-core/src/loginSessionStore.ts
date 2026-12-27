import type { LoginLogger } from "./logger";
import type {
    LoginAccount,
    LoginAccountRecord,
    LoginAccountsState,
    LoginSessionRecord,
    LoginSessionState,
} from "./loginSessionTypes";
import type { LoginSessionMethod, SavedLoginSession } from "./savedLogin";
import type { SessionAuthSnapshot } from "./session";

const SIGNED_OUT: SessionAuthSnapshot = { type: "none", isAuthenticated: false, pubkey: "" };

export interface LoginSessionStoreOptions {
    record: LoginSessionRecord | LoginAccountRecord;
    /** Whether the account can come back: its method is offered and what it needs is still saved. */
    canReturn: (login: SavedLoginSession) => boolean;
    logger: Pick<LoginLogger, "error">;
}

/**
 * The current session and the accounts on this device, with what the record
 * keeps of them. It tells who listens about each change, and never touches a
 * key or a connection.
 */
export class LoginSessionStore {
    /** The record, when it keeps a list of accounts. */
    readonly accountRecord: LoginAccountRecord | null;
    /** The current session, for the client. */
    readonly state: LoginSessionState;
    /** The accounts the user can come back to, and the current one, for the client. */
    readonly accounts: LoginAccountsState;

    private readonly record: LoginSessionRecord | LoginAccountRecord;
    private readonly canReturn: (login: SavedLoginSession) => boolean;
    private readonly logger: Pick<LoginLogger, "error">;
    private session: SessionAuthSnapshot = SIGNED_OUT;
    private isKept = false;
    private readonly listeners = new Set<(session: SessionAuthSnapshot) => void>();
    /** With what each was told last. */
    private readonly accountListeners = new Map<(accounts: readonly LoginAccount[]) => void, string>();
    /** Counts Nosskey sessions; see `SessionAuthSnapshot.nosskeySessionGeneration`. */
    private nosskeySessionGeneration = 0;

    constructor({ record, canReturn, logger }: LoginSessionStoreOptions) {
        this.record = record;
        this.accountRecord = "list" in record ? record : null;
        this.canReturn = canReturn;
        this.logger = logger;
        const store = this;
        this.state = {
            get value() { return store.session; },
            subscribe: (listener) => {
                this.listeners.add(listener);
                listener(this.session);
                return () => { this.listeners.delete(listener); };
            },
        };
        this.accounts = {
            get value() { return store.readAccounts(); },
            subscribe: (listener) => {
                const value = this.readAccounts();
                this.accountListeners.set(listener, JSON.stringify(value));
                listener(value);
                return () => { this.accountListeners.delete(listener); };
            },
        };
    }

    /** The current session. Each change is a new snapshot. */
    get current(): SessionAuthSnapshot {
        return this.session;
    }

    /** The current session as it is on record, or null while signed out. */
    get currentLogin(): SavedLoginSession | null {
        return this.session.isAuthenticated
            ? { method: this.session.type as LoginSessionMethod, pubkey: this.session.pubkey }
            : null;
    }

    /** Whether the current account can come back after a reload; see `LoginAccount.kept`. */
    get isCurrentKept(): boolean {
        return this.isKept;
    }

    signIn(method: LoginSessionMethod, pubkey: string, kept: boolean): void {
        this.write({ method, pubkey }, kept);
        // A new Nosskey session gets its own generation, so a signature
        // waiting from an earlier session of the same account stops.
        this.set(method === "nosskey"
            ? { type: method, isAuthenticated: true, pubkey, nosskeySessionGeneration: ++this.nosskeySessionGeneration }
            : { type: method, isAuthenticated: true, pubkey });
    }

    /** Whether the current account can come back has changed. The session itself stays, with its signatures in progress. */
    setCurrentKept(kept: boolean): void {
        const login = this.currentLogin;
        if (!login || kept === this.isKept) return;
        // Still on record as kept, so that a logout takes it off.
        if (!this.write(login, kept)) this.isKept = true;
        this.notifyAccounts();
    }

    /** Whether the record took it. */
    private write(login: SavedLoginSession, kept: boolean): boolean {
        this.isKept = kept;
        try {
            if (this.accountRecord) this.accountRecord.write(login, { listed: kept });
            else this.record.write(login);
            return true;
        } catch (error) {
            // A full or blocked storage keeps the session for this page only.
            this.logger.error("session record write failed", error);
            return false;
        }
    }

    signOut(thisTabOnly = false): void {
        try {
            if (thisTabOnly && this.accountRecord) this.accountRecord.clear({ thisTabOnly });
            else this.record.clear();
        } catch (error) {
            this.logger.error("session record removal failed", error);
        }
        this.set(SIGNED_OUT);
    }

    readRecord(): SavedLoginSession | null {
        try {
            return this.record.read();
        } catch {
            return null;
        }
    }

    /** Every account on record, whether or not it can come back. Null when the list cannot be read. */
    readList(): SavedLoginSession[] | null {
        try {
            if (this.accountRecord) return this.accountRecord.list();
        } catch {
            return null;
        }
        const saved = this.readRecord();
        return saved ? [saved] : [];
    }

    /** Takes the account off the list, when there is one. */
    takeOffList(pubkey: string): void {
        try {
            this.accountRecord?.remove(pubkey);
        } catch (error) {
            this.logger.error("account removal failed", error);
        }
    }

    /** Whether the login is the one in use, or in the list. A list that cannot be read may hold it. */
    mayKeep({ method, pubkey }: SavedLoginSession): boolean {
        const isIt = (login: SavedLoginSession | null) => login?.method === method && login.pubkey === pubkey;
        const inUse = this.currentLogin ?? this.readRecord();
        const listed = this.accountRecord ? this.readList() : [];
        return isIt(inUse) || !listed || listed.some(isIt);
    }

    /**
     * What another tab did to a login of this one that is in the list:
     * removed the account, or replaced the method. Null for neither, and
     * without a list that can be read.
     */
    changeElsewhere({ method, pubkey }: SavedLoginSession): "removed" | "replaced" | null {
        const listed = this.accountRecord ? this.readList() : null;
        if (!listed) return null;
        const account = listed.find((login) => login.pubkey === pubkey);
        if (!account) return "removed";
        return account.method === method ? null : "replaced";
    }

    readAccounts(): LoginAccount[] {
        const accounts = (this.readList() ?? []).filter(this.canReturn)
            .map(({ method, pubkey }): LoginAccount => ({ method, pubkey, kept: true }));
        const current = this.currentLogin;
        if (!current || accounts.some(({ pubkey }) => pubkey === current.pubkey)) return accounts;
        return [...accounts, { ...current, kept: false }];
    }

    /** Tells each listener whose last list differs from the accounts now. */
    notifyAccounts(): void {
        if (this.accountListeners.size === 0) return;
        const value = this.readAccounts();
        const seen = JSON.stringify(value);
        for (const [listener, last] of [...this.accountListeners]) {
            if (last === seen || !this.accountListeners.has(listener)) continue;
            this.accountListeners.set(listener, seen);
            listener(value);
        }
    }

    private set(next: SessionAuthSnapshot): void {
        this.session = next;
        // A listener may change the session again; the rest then hear of the newest.
        for (const listener of this.listeners) listener(this.session);
        this.notifyAccounts();
    }
}
