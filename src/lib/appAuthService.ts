import { AuthService } from './authService';
import { authStoreSessionSink } from './appAuthSession';
import { getAppRuntimeEnvironment } from './appRuntimeEnvironment';
import { getAppStorage } from './appStorage';
import { nip46Service } from './appNip46Service';
import { parentClientAuthService } from './parentClientAuthService';

export type { PendingNip46AuthSession } from './authService';

const runtimeEnvironment = getAppRuntimeEnvironment();

/** The app's login service, reporting sessions to `authStore`. */
export const authService = new AuthService({
    session: authStoreSessionSink,
    nip46Service,
    parentClientAuthService,
    localStorage: getAppStorage(),
    serviceWorkerEnabled: runtimeEnvironment.serviceWorkerEnabled,
    localNsecAuthEnabled: runtimeEnvironment.localNsecAuthEnabled,
    publicKeyAuthEnabled: runtimeEnvironment.publicKeyAuthEnabled,
});
