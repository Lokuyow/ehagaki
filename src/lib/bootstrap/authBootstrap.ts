import { createRxNostr } from "rx-nostr";
import { verifier } from "@rx-nostr/crypto";
import { ProfileDataFactory, ProfileUrlUtils } from "../profileManager";
import { RelayManager } from "../relayManager";
import { RelayProfileService } from "../relayProfileService";
import type { AccountManager } from "../accountManager";
import type { ProfileData, RelayConfig } from "../types";
import { profilesRepository } from "../storage/profilesRepository";
import { profileMetadataCache } from "../profileMetadataCache.svelte";
import { createAppNip42Authenticator } from "../appNostrAuth";
import { createRelayAuthDemandGate, type RelayAuthMode } from "../relayAuthDemand";
import { createPostHistoryScanVerifier, registerPostHistoryScanVerifier, registerPostHistoryRelayEventSource } from "../postHistoryRawEventVerification";

export interface NostrSessionBootstrap {
    rxNostr: ReturnType<typeof createRxNostr>;
    relayProfileService: RelayProfileService;
}

interface RelayListUpdatedStoreLike {
    value: number;
    set: (value: number) => void;
}

type CachedAccountProfile = { name: string; displayName: string; picture: string };

interface AccountProfileCacheStoreLike {
    setProfile: (pubkeyHex: string, profile: CachedAccountProfile) => void;
    /** Applies several profiles in one update. */
    setProfiles?: (entries: ReadonlyArray<readonly [string, CachedAccountProfile]>) => void;
}

interface AccountListStoreLike {
    set: (value: ReturnType<AccountManager["getAccounts"]>) => void;
}

interface ProfileDataStoreLike {
    set: (value: ProfileData) => void;
}

interface BooleanStoreLike {
    set: (value: boolean) => void;
}

interface InitializeNostrSessionParams {
    pubkeyHex?: string;
    /** How this session answers NIP-42 challenges. Defaults to `eager`. */
    relayAuth?: RelayAuthMode;
    relayListUpdatedStore: RelayListUpdatedStoreLike;
    setRelayManager: (relayManager: RelayManager) => void;
    onRelayConfigSaved?: (pubkeyHex: string, relayConfig: RelayConfig | null) => void | Promise<void>;
    hostRelayConfig?: RelayConfig;
    isCurrent?: () => boolean;
    signal?: AbortSignal;
}

interface RunInitializeNostrSessionParams extends InitializeNostrSessionParams {
    onSession: (session: NostrSessionBootstrap) => void | Promise<void>;
}

interface SyncAccountStoresParams {
    accountManager: Pick<AccountManager, "getAccounts">;
    accountListStore: AccountListStoreLike;
    accountProfileCacheStore: AccountProfileCacheStoreLike;
    isCurrent?: () => boolean;
}

interface CompletePostAuthBootstrapParams extends SyncAccountStoresParams, InitializeNostrSessionParams {
    pubkeyHex: string;
    closeAuthDialogs: () => void;
    profileDataStore: ProfileDataStoreLike;
    profileLoadedStore: BooleanStoreLike;
    isLoadingProfileStore: BooleanStoreLike;
    isCurrent?: () => boolean;
    profileRelayHints?: string[];
    profileLoadMode?: 'blocking' | 'background';
    onProfileFetchStatusChange?: (pending: boolean) => void;
}

interface ApplyProfileToStoresParams {
    pubkeyHex: string;
    profile: ProfileData;
    profileDataStore: ProfileDataStoreLike;
    profileLoadedStore: BooleanStoreLike;
    accountProfileCacheStore: AccountProfileCacheStoreLike;
}

interface RefreshRelaysAndProfileForAccountParams {
    pubkeyHex: string;
    relayProfileService: Pick<RelayProfileService, 'refreshRelaysAndProfile'>;
    profileDataStore: ProfileDataStoreLike;
    profileLoadedStore: BooleanStoreLike;
    accountProfileCacheStore: AccountProfileCacheStoreLike;
    isCurrent?: () => boolean;
}

export async function initializeNostrSession({
    pubkeyHex,
    relayAuth = 'eager',
    relayListUpdatedStore,
    setRelayManager,
    onRelayConfigSaved,
    hostRelayConfig,
    isCurrent = () => true,
    signal,
}: InitializeNostrSessionParams): Promise<NostrSessionBootstrap> {
    const scanVerifier = createPostHistoryScanVerifier(verifier);
    const authDemand = pubkeyHex && relayAuth === 'on-demand' ? createRelayAuthDemandGate() : undefined;
    const rxNostr = createRxNostr({
        verifier: scanVerifier.verify,
        // The post-history relay source relies on this documented rx-nostr
        // boundary. Keep it explicit rather than depending on the default.
        skipVerify: false,
        ...(pubkeyHex && relayAuth !== 'off' ? {
            authenticator: createAppNip42Authenticator(pubkeyHex, authDemand ? { waitForDemand: authDemand.waitForDemand } : undefined),
        } : {}),
    });
    // The gate follows this instance and releases itself when it is disposed.
    authDemand?.observe(rxNostr);
    registerPostHistoryRelayEventSource(rxNostr);
    registerPostHistoryScanVerifier(rxNostr, scanVerifier);
    const relayManager = new RelayManager(rxNostr, {
        relayListUpdatedStore: {
            value: relayListUpdatedStore.value,
            set: (value: number) => {
                if (isCurrent() && !signal?.aborted) relayListUpdatedStore.set(value);
            },
        },
        onRelayConfigSaved: onRelayConfigSaved
            ? (owner, config) => isCurrent() && !signal?.aborted ? onRelayConfigSaved(owner, config) : undefined
            : undefined,
        hostRelayConfig,
    });
    const relayProfileService = new RelayProfileService(
        rxNostr,
        relayManager,
    );

    const dispose = () => rxNostr.dispose();
    if (signal?.aborted) dispose();
    else signal?.addEventListener('abort', dispose, { once: true });
    try {
        if (isCurrent() && !signal?.aborted) {
            setRelayManager(relayManager);
            await relayProfileService.initializeRelays(pubkeyHex, signal);
        }
    } catch (error) {
        dispose();
        throw error;
    } finally {
        signal?.removeEventListener('abort', dispose);
    }

    return {
        rxNostr,
        relayProfileService,
    };
}

export async function runInitializeNostrSession({
    onSession,
    ...params
}: RunInitializeNostrSessionParams): Promise<void> {
    const session = await initializeNostrSession(params);
    await onSession(session);
}

function toCachedAccountProfile(
    name: string | undefined,
    displayName: string | undefined,
    picture: unknown,
): CachedAccountProfile {
    return {
        name: name || "",
        displayName: displayName || "",
        picture: typeof picture === "string" ? ProfileUrlUtils.ensureProfileMarker(picture) : "",
    };
}

export async function syncAccountStores({
    accountManager,
    accountListStore,
    accountProfileCacheStore,
    isCurrent = () => true,
}: SyncAccountStoresParams): Promise<void> {
    if (!isCurrent()) return;
    const accounts = accountManager.getAccounts();
    accountListStore.set(accounts);
    if (accounts.length === 0) return;

    // One query for the saved profiles. A failed query falls back to reading
    // every account one by one.
    const pubkeys = accounts.map((account) => account.pubkeyHex);
    const records = await profilesRepository.bulkGetRecords(pubkeys).catch(() => null);
    if (!isCurrent()) return;

    const entries: Array<[string, CachedAccountProfile]> = [];
    const missing: string[] = [];
    pubkeys.forEach((pubkeyHex, index) => {
        const record = records?.[index];
        if (record) {
            entries.push([pubkeyHex, toCachedAccountProfile(record.name, record.displayName, record.pictureUrl)]);
        } else {
            missing.push(pubkeyHex);
        }
    });

    // get() also imports a profile still saved in the legacy localStorage
    // format, so accounts without a record are read through it.
    if (missing.length > 0) {
        const profiles = await Promise.all(missing.map((pubkeyHex) => profilesRepository.get(pubkeyHex)));
        if (!isCurrent()) return;
        profiles.forEach((profile, index) => {
            if (profile) {
                entries.push([missing[index], toCachedAccountProfile(profile.name, profile.displayName, profile.picture)]);
            }
        });
    }

    if (entries.length === 0 || !isCurrent()) return;
    if (accountProfileCacheStore.setProfiles) {
        accountProfileCacheStore.setProfiles(entries);
    } else {
        for (const [pubkeyHex, profile] of entries) {
            accountProfileCacheStore.setProfile(pubkeyHex, profile);
        }
    }
}

export function applyProfileToStores({
    pubkeyHex,
    profile,
    profileDataStore,
    profileLoadedStore,
    accountProfileCacheStore,
}: ApplyProfileToStoresParams): void {
    profileDataStore.set(profile);
    profileLoadedStore.set(true);
    accountProfileCacheStore.setProfile(pubkeyHex, {
        name: profile.name,
        displayName: profile.displayName,
        picture: profile.picture,
    });
}

function createDefaultProfileForAccount(pubkeyHex: string): ProfileData {
    return new ProfileDataFactory().createProfileData({}, pubkeyHex);
}

export async function refreshRelaysAndProfileForAccount({
    pubkeyHex,
    relayProfileService,
    profileDataStore,
    profileLoadedStore,
    accountProfileCacheStore,
    isCurrent = () => true,
}: RefreshRelaysAndProfileForAccountParams): Promise<ProfileData | null> {
    const fetchedProfile = await relayProfileService.refreshRelaysAndProfile(pubkeyHex);
    if (!isCurrent()) return null;
    const profile = fetchedProfile ?? createDefaultProfileForAccount(pubkeyHex);

    applyProfileToStores({
        pubkeyHex,
        profile,
        profileDataStore,
        profileLoadedStore,
        accountProfileCacheStore,
    });

    return profile;
}

export async function completePostAuthBootstrap({
    pubkeyHex,
    closeAuthDialogs,
    relayListUpdatedStore,
    setRelayManager,
    profileDataStore,
    profileLoadedStore,
    isLoadingProfileStore,
    accountManager,
    accountListStore,
    accountProfileCacheStore,
    onRelayConfigSaved,
    hostRelayConfig,
    isCurrent = () => true,
    relayAuth,
    profileRelayHints,
    profileLoadMode = 'blocking',
    onProfileFetchStatusChange,
    signal,
}: CompletePostAuthBootstrapParams): Promise<NostrSessionBootstrap> {
    const current = () => isCurrent() && !signal?.aborted;
    const background = profileLoadMode === 'background';
    const setProfilePending = (pending: boolean) => {
        if (current()) onProfileFetchStatusChange?.(pending);
    };
    setProfilePending(true);
    isLoadingProfileStore.set(!background);
    closeAuthDialogs();

    let profileResolved = false;
    const apply = (profile: ProfileData) => {
        if (current()) applyProfileToStores({ pubkeyHex, profile, profileDataStore, profileLoadedStore, accountProfileCacheStore });
    };
    if (background && current()) {
        apply(createDefaultProfileForAccount(pubkeyHex));
        // IndexedDB must not hold relay initialization or posting readiness open.
        void profileMetadataCache.getCachedProfile(pubkeyHex).then(profile => {
            if (profile && !profileResolved) apply(profile);
        }).catch(() => undefined);
    }

    let session: NostrSessionBootstrap | undefined;
    const cancelPendingSession = () => session?.rxNostr.dispose();
    try {
        session = await initializeNostrSession({
            pubkeyHex,
            relayAuth,
            relayListUpdatedStore,
            setRelayManager,
            onRelayConfigSaved,
            hostRelayConfig,
            isCurrent: current,
            signal,
        });
        if (signal?.aborted) cancelPendingSession();
        else signal?.addEventListener('abort', cancelPendingSession, { once: true });
        if (!current()) return session;
        if (background) {
            await session.relayProfileService.fetchRelays(pubkeyHex, false, signal);
            if (!current()) return session;
            void session.relayProfileService.fetchProfile(pubkeyHex, false, signal, profileRelayHints).then(profile => {
                if (profile) {
                    profileResolved = true;
                    apply(profile);
                }
            }).catch(() => undefined).finally(() => setProfilePending(false));
            return session;
        }
        const fetchedProfile = await session.relayProfileService.initializeForLogin(pubkeyHex, signal, profileRelayHints);
        if (!current()) return session;
        const profile = fetchedProfile ?? createDefaultProfileForAccount(pubkeyHex);

        applyProfileToStores({
            pubkeyHex,
            profile,
            profileDataStore,
            profileLoadedStore,
            accountProfileCacheStore,
        });

        return session;
    } catch (error) {
        setProfilePending(false);
        session?.rxNostr.dispose();
        if (session && signal?.aborted) return session;
        throw error;
    } finally {
        signal?.removeEventListener('abort', cancelPendingSession);
        if (current()) {
            if (!background) setProfilePending(false);
            isLoadingProfileStore.set(false);
            const sync = syncAccountStores({ accountManager, accountListStore, accountProfileCacheStore, isCurrent: current });
            if (background) void sync.catch(() => undefined);
            else await sync;
        }
    }
}
