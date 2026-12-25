import type { AccountAuthType } from './types';
import { runNip07Login, runNip46Login } from './appAuthUtils';

interface Nip46DisconnectController {
    disconnect: () => Promise<void>;
}

export interface AppAuthInteractionControllerDependencies {
    getCurrentAuthType(): string | undefined;
    getCurrentPubkeyHex(): string | undefined;
    authenticateWithNip07(
        options?: { isCurrent?: () => boolean },
    ): Promise<{ success: boolean; pubkeyHex?: string; error?: string }>;
    authenticateWithNip46(
        bunkerUrl: string,
        options?: { isCurrent?: () => boolean },
    ): Promise<{ success: boolean; pubkeyHex?: string; error?: string }>;
    cancelPendingNip46Auth(): Promise<void>;
    clearNip46RuntimeForAuthChange(params: {
        currentAuthType?: string;
        currentPubkeyHex?: string | null;
        nextAuthType: AccountAuthType;
        nextPubkeyHex?: string | null;
        nip46Service: Nip46DisconnectController;
    }): Promise<void>;
    handlePostAuth(pubkeyHex: string): Promise<void>;
    setNip07Loading(next: boolean): void;
    setNip46Loading(next: boolean): void;
    nip46Service: Nip46DisconnectController;
    logger: Pick<Console, 'error'>;
}

export interface AppAuthInteractionController {
    /** `isCurrent` lets the caller drop an answer that arrives after another login started. */
    handleNip07Login(isCurrent?: () => boolean): Promise<string | undefined>;
    /** `isCurrent` as in `handleNip07Login`. */
    handleNip46Login(bunkerUrl: string, isCurrent?: () => boolean): Promise<string | undefined>;
}

export function createAppAuthInteractionController(
    deps: AppAuthInteractionControllerDependencies,
): AppAuthInteractionController {
    async function handleNip07Login(isCurrent?: () => boolean): Promise<string | undefined> {
        return runNip07Login({
            currentAuthType: deps.getCurrentAuthType(),
            currentPubkeyHex: deps.getCurrentPubkeyHex(),
            authenticateWithNip07: deps.authenticateWithNip07,
            cancelPendingNip46Auth: deps.cancelPendingNip46Auth,
            clearNip46RuntimeForAuthChange: deps.clearNip46RuntimeForAuthChange,
            handlePostAuth: deps.handlePostAuth,
            setLoading: deps.setNip07Loading,
            nip46Service: deps.nip46Service,
            console: deps.logger,
        }, isCurrent);
    }

    async function handleNip46Login(
        bunkerUrl: string,
        isCurrent?: () => boolean,
    ): Promise<string | undefined> {
        return runNip46Login(
            {
                authenticateWithNip46: deps.authenticateWithNip46,
                handlePostAuth: deps.handlePostAuth,
                setLoading: deps.setNip46Loading,
                console: deps.logger,
            },
            bunkerUrl,
            isCurrent,
        );
    }

    return {
        handleNip07Login,
        handleNip46Login,
    };
}
