import { createAppNostrAuthService } from "../appNostrAuth";
import type { AuthService, UploadConnectionTestResult, UploadDestination } from "../types";
import { getUploadAdapter } from "./uploadAdapterRegistry";

export async function testUploadDestinationConnection(
    destination: UploadDestination,
    dependencies: {
        fetch?: typeof fetch;
        authService?: AuthService;
    } = {},
): Promise<UploadConnectionTestResult> {
    try {
        const adapter = getUploadAdapter(destination.protocol);
        return await adapter.testConnection({
            destination,
            fetch: dependencies.fetch ?? window.fetch.bind(window),
            authService: dependencies.authService ?? createAppNostrAuthService(),
        });
    } catch (error) {
        return {
            success: false,
            message: error instanceof Error ? error.message : String(error),
        };
    }
}
