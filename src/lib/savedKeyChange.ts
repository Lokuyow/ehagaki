import type { PasskeyUnlockRecord } from 'keytten-core/passkeyUnlock';
import {
    readStoredPasskeyUnlockRecord,
    removePasskeyUnlockRecord,
    writePasskeyUnlockRecord,
    type StoredPasskeyUnlockRecord,
} from 'keytten-core/passkeyUnlockStorage';
import type { AuthServiceRuntime } from './authServiceRuntime';

type Runtime = Pick<AuthServiceRuntime, 'keyManager' | 'localStorage' | 'storageKeys' | 'passkeyUnlock'>;

/** What is saved for an account before a change. */
interface SavedBefore {
    key: string | null;
    record: Exclude<StoredPasskeyUnlockRecord, { status: 'error' }>;
}

/**
 * One change of how an nsec account's key is saved: the key itself (plain or
 * encrypted) and the record of the passkey that also opens it.
 *
 * A read that fails says nothing: neither that nothing is saved nor that a
 * write failed. So a change starts only when all that is saved could be read,
 * each step tells whether it was seen to be done, and a passkey is let go only
 * once what it opened is seen to be replaced. A step that fails is followed by
 * {@link undo}, and the last one by {@link finish}.
 */
export class SavedKeyChange {
    private readonly touched = { key: false, record: false };
    private created: PasskeyUnlockRecord | null = null;

    private constructor(
        private readonly runtime: Runtime,
        private readonly pubkeyHex: string,
        private readonly before: SavedBefore,
    ) { }

    /** Null when some of what is saved cannot be read: then nothing may be changed. */
    static begin(runtime: Runtime, pubkeyHex: string): SavedKeyChange | null {
        const key = runtime.keyManager.readStoredKey(pubkeyHex);
        const record = readStoredPasskeyUnlockRecord(runtime.localStorage, runtime.storageKeys, pubkeyHex);
        if (key.status === 'error' || record.status === 'error') return null;
        return new SavedKeyChange(runtime, pubkeyHex, {
            key: key.status === 'found' ? key.secretKey : key.status === 'encrypted' ? key.ncryptsec : null,
            record,
        });
    }

    /** The passkey that opened the key before the change, if any. */
    get previousPasskey(): PasskeyUnlockRecord | null {
        return this.before.record.status === 'found' ? this.before.record.record : null;
    }

    writeKey(value: string): boolean {
        if (this.before.key === value) return true;
        this.touched.key = true;
        return this.runtime.keyManager.writeStoredKeyForMigration(this.pubkeyHex, value).status === 'saved';
    }

    removeKey(): boolean {
        if (this.before.key === null) return true;
        this.touched.key = true;
        return this.runtime.keyManager.removeStoredKeyForMigration(this.pubkeyHex).status === 'removed';
    }

    /** Saves the record of a passkey made for this change. */
    writeRecord(record: PasskeyUnlockRecord): boolean {
        this.touched.record = true;
        this.created = record;
        return writePasskeyUnlockRecord(this.runtime.localStorage, this.runtime.storageKeys, this.pubkeyHex, record);
    }

    removeRecord(): boolean {
        if (this.before.record.status === 'missing') return true;
        this.touched.record = true;
        return removePasskeyUnlockRecord(this.runtime.localStorage, this.runtime.storageKeys, this.pubkeyHex);
    }

    /** Tells the passkey manager when the earlier passkey opens nothing any more. */
    finish(): void {
        const previous = this.previousPasskey;
        if (this.touched.record && previous && previous.credentialId !== this.created?.credentialId) {
            this.runtime.passkeyUnlock?.forget(previous);
        }
    }

    /**
     * Puts back what was saved. What the change added goes, with its passkey,
     * only when what was there before is seen to be back, or when there was
     * nothing. Otherwise it stays: it may be the only copy of the key.
     */
    undo(): void {
        const { touched, created, previousPasskey } = this;
        const hadKey = this.before.key !== null;
        let isKeyBack = !touched.key || (hadKey && this.putKeyBack());
        let isRecordBack = !touched.record || (previousPasskey !== null && this.putRecordBack());
        const opens = (hadKey && isKeyBack) || (previousPasskey !== null && isRecordBack);
        if (opens || (!hadKey && !previousPasskey)) {
            isRecordBack ||= this.putRecordBack();
            isKeyBack ||= !hadKey && this.clearKey();
        }
        // A record that may still be there needs its passkey.
        if (created && isRecordBack && created.credentialId !== previousPasskey?.credentialId) {
            this.runtime.passkeyUnlock?.forget(created);
        }
    }

    private putKeyBack(): boolean {
        const { keyManager } = this.runtime;
        const { key } = this.before;
        const isBack = () => {
            const now = keyManager.readStoredKey(this.pubkeyHex);
            return (now.status === 'found' && now.secretKey === key) || (now.status === 'encrypted' && now.ncryptsec === key);
        };
        return isBack() || keyManager.writeStoredKeyForMigration(this.pubkeyHex, key!).status === 'saved' || isBack();
    }

    /** Whether the record is as it was, or gone when there was none. */
    private putRecordBack(): boolean {
        const { localStorage, storageKeys } = this.runtime;
        const { record } = this.before;
        const isBack = () => {
            const now = readStoredPasskeyUnlockRecord(localStorage, storageKeys, this.pubkeyHex);
            return now.status === 'found' ? record.status === 'found' && now.raw === record.raw : now.status === record.status;
        };
        if (isBack()) return true;
        try {
            const name = storageKeys.passkeyUnlock(this.pubkeyHex);
            if (record.status === 'found') localStorage.setItem(name, record.raw);
            else localStorage.removeItem(name);
        } catch {
            // The next read tells.
        }
        return isBack();
    }

    /** Takes a key away that the change has added. Whether it is seen to be gone. */
    private clearKey(): boolean {
        const { keyManager, localStorage, storageKeys } = this.runtime;
        const isRemoved = () => keyManager.removeStoredKeyForMigration(this.pubkeyHex).status === 'removed';
        if (isRemoved()) return true;
        // A storage that refuses to remove it may still take an empty value, which counts as none.
        try {
            const name = storageKeys.secretKey(this.pubkeyHex);
            if (localStorage.getItem(name) !== null) localStorage.setItem(name, '');
        } catch {
            // The next read tells.
        }
        return keyManager.readStoredKey(this.pubkeyHex).status === 'missing';
    }
}
