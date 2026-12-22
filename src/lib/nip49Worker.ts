/// <reference lib="webworker" />
import { createInlineNip49Codec, isNip49ErrorCode } from '@ehagaki/nostr-login-core/nip49';
import type { Nip49WorkerRequest, Nip49WorkerResponse } from './nip49WorkerProtocol';

// Runs scrypt off the UI thread. The worker handles one request and is then
// terminated by the caller, so no key or password outlives the request here.
const codec = createInlineNip49Codec();

function send(message: Nip49WorkerResponse, transfer: Transferable[] = []): void {
    self.postMessage(message, transfer);
}

function sendError(error: unknown): void {
    const code = (error as { code?: unknown } | null)?.code;
    send({ type: 'error', code: isNip49ErrorCode(code) ? code : 'codec-failed' });
}

self.addEventListener('message', (message: MessageEvent<Nip49WorkerRequest>) => {
    const request = message.data;
    if (request?.type === 'encrypt' || request?.type === 'decrypt') send({ type: 'started' });
    if (request?.type === 'encrypt') {
        void codec.encrypt(request.secretKey, request.password, request.options)
            .then((ncryptsec) => send({ type: 'encrypted', ncryptsec }))
            .catch(sendError);
    } else if (request?.type === 'decrypt') {
        void codec.decrypt(request.ncryptsec, request.password, request.options)
            .then((secretKey) => send({ type: 'decrypted', secretKey }, [secretKey.buffer]))
            .catch(sendError);
    }
});

export {};
