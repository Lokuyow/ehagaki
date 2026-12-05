export type PendingDeletionRequestStatus =
    | "pending"
    | "processing"
    | "failed";

export const pendingDeletionRequestsState = $state<
    Record<string, PendingDeletionRequestStatus | undefined>
>({});

export function setPendingDeletionRequest(
    eventId: string,
    status: PendingDeletionRequestStatus,
): void {
    if (!eventId || pendingDeletionRequestsState[eventId] === status) {
        return;
    }

    pendingDeletionRequestsState[eventId] = status;
}

export function updatePendingDeletionRequests(
    nextEntries: Record<string, PendingDeletionRequestStatus | undefined>,
): void {
    for (const [eventId, status] of Object.entries(nextEntries)) {
        if (!eventId) {
            continue;
        }

        if (status === undefined) {
            if (eventId in pendingDeletionRequestsState) {
                delete pendingDeletionRequestsState[eventId];
            }
            continue;
        }

        if (pendingDeletionRequestsState[eventId] !== status) {
            pendingDeletionRequestsState[eventId] = status;
        }
    }
}

export function clearPendingDeletionRequest(eventId: string): void {
    if (!eventId || !(eventId in pendingDeletionRequestsState)) {
        return;
    }

    delete pendingDeletionRequestsState[eventId];
}

export function resetPendingDeletionRequests(): void {
    for (const eventId of Object.keys(pendingDeletionRequestsState)) {
        delete pendingDeletionRequestsState[eventId];
    }
}

export function replacePendingDeletionRequests(
    nextEntries: Record<string, PendingDeletionRequestStatus | undefined>,
): void {
    for (const eventId of Object.keys(pendingDeletionRequestsState)) {
        if (
            !Object.prototype.hasOwnProperty.call(nextEntries, eventId)
            || nextEntries[eventId] === undefined
        ) {
            delete pendingDeletionRequestsState[eventId];
        }
    }

    for (const [eventId, status] of Object.entries(nextEntries)) {
        if (!eventId || status === undefined) {
            continue;
        }

        if (pendingDeletionRequestsState[eventId] !== status) {
            pendingDeletionRequestsState[eventId] = status;
        }
    }
}