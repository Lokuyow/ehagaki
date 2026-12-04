import { AuthService } from './authService';
import { authStoreSessionSink } from './appAuthSession';

export type { PendingNip46AuthSession } from './authService';

/** The app's login service, reporting sessions to `authStore`. */
export const authService = new AuthService({ session: authStoreSessionSink });
