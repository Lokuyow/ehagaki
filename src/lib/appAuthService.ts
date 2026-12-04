import { AuthService } from './authService';
import { authStoreSessionSink, keyManager } from './appAuthSession';
import { createAppNip49Codec } from './appNip49Codec';
import { getAppRuntimeEnvironment } from './appRuntimeEnvironment';
import { getAppStorage } from './appStorage';
import { nip46Service } from './appNip46Service';
import { parentClientAuthService } from './parentClientAuthService';

export type { PendingNip46AuthSession } from './authService';

const runtimeEnvironment = getAppRuntimeEnvironment();

/** The app's login service, reporting sessions to `authStore`. */
export const authService = new AuthService({
    session: authStoreSessionSink,
    // The same instance signs, so keys unlocked here are the ones it reads.
    keyManager,
    nip49Codec: createAppNip49Codec(),
    nip46Service,
    parentClientAuthService,
    localStorage: getAppStorage(),
    serviceWorkerEnabled: runtimeEnvironment.serviceWorkerEnabled,
    localNsecAuthEnabled: runtimeEnvironment.localNsecAuthEnabled,
    publicKeyAuthEnabled: runtimeEnvironment.publicKeyAuthEnabled,
});
