import { AuthService } from './authService';
import { authStoreSessionSink } from './appAuthSession';
import { nip46Service } from './nip46Service';
import { parentClientAuthService } from './parentClientAuthService';

export type { PendingNip46AuthSession } from './authService';

/** The app's login service, reporting sessions to `authStore`. */
export const authService = new AuthService({
    session: authStoreSessionSink,
    nip46Service,
    parentClientAuthService,
});
