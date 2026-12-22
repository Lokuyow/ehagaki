/**
 * Where the package's components send their logs. `globalThis.console` fits,
 * and is the default wherever a component takes one. Logs carry an English
 * message or event code and, at most, a details object with phase names,
 * outcomes, counts or a caught error: never keys, tokens or request bodies.
 */
export interface LoginLogger {
    debug(message: string, ...details: unknown[]): void;
    warn(message: string, ...details: unknown[]): void;
    error(message: string, ...details: unknown[]): void;
}

