import { ClerkOptions, ListenerCallback } from "@clerk/types";

export interface ClerkAngularOptions {
    publishableKey: string;
    clerkOptions?: ClerkOptions;
    listenerCallback?: ListenerCallback;
    debug?: boolean;
}

export const DEFAULT_CLERK_CONFIG: Partial<ClerkAngularOptions> = {
    debug: false
} as const;