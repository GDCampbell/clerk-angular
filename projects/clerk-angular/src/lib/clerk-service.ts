import { isPlatformBrowser } from '@angular/common';
import {
  computed,
  inject,
  Injectable,
  OnDestroy,
  PLATFORM_ID,
  signal,
  Signal,
} from '@angular/core';
import { Clerk } from '@clerk/clerk-js';
import {
  ClientResource,
  OrganizationResource,
  SessionResource,
  SignInProps,
  SignUpProps,
  UnsubscribeCallback,
  UserResource,
} from '@clerk/types';
import { ClerkAngularOptions, DEFAULT_CLERK_CONFIG } from './clerk-angular.config';

@Injectable({
  providedIn: 'root',
})
export class ClerkService implements OnDestroy {
  public readonly clerk: Signal<Clerk> = computed(() => {
    const clerk = this.#clerkInstance();

    if (!clerk) {
      throw new Error(
        '[ClerkService] Clerk has not been initialized. Please call initialize() before using the service.'
      );
    }
    return clerk;
  });
  public readonly isInitialized: Signal<boolean>;
  public readonly isLoaded: Signal<boolean>;

  public readonly client: Signal<ClientResource | null>;
  public readonly user: Signal<UserResource | null>;
  public readonly session: Signal<SessionResource | null>;
  public readonly organization: Signal<OrganizationResource | null>;
  public readonly isSignedIn = computed(
    () => this.#clerkInstance()?.isSignedIn && !!this.#user() && !!this.#session()
  );

  readonly #platformId = inject(PLATFORM_ID);
  readonly #initialized = signal(false);
  readonly #clerkInstance = signal<Clerk | null>(null);
  readonly #client = signal<ClientResource | null>(null);
  readonly #loaded = signal(false);
  readonly #configuration = signal<ClerkAngularOptions | null>(null);
  readonly #unsubscribeCallbacks: UnsubscribeCallback[] = [];
  readonly #user = signal<UserResource | null>(null);
  readonly #session = signal<SessionResource | null>(null);
  readonly #organization = signal<OrganizationResource | null>(null);

  constructor() {
    this.isInitialized = this.#initialized.asReadonly();
    this.isLoaded = this.#loaded.asReadonly();
    this.client = this.#client.asReadonly();
    this.user = this.#user.asReadonly();
    this.session = this.#session.asReadonly();
    this.organization = this.#organization.asReadonly();
  }

  public ngOnDestroy(): void {
    if (this.#configuration()?.debug) {
      console.debug('[ClerkService] Destroying ClerkService and cleaning up listeners.');
    }

    this.#unsubscribeCallbacks.forEach(unsubscribe => unsubscribe());
    this.#unsubscribeCallbacks.length = 0;
  }

  public async initialize(options: ClerkAngularOptions): Promise<void> {
    if (!isPlatformBrowser(this.#platformId)) {
      throw new Error(
        '[ClerkService] Clerk can only be initialized in a browser environment currently.'
      );
    }

    if (this.#initialized()) {
      console.warn('[ClerkService] Clerk has already been initialized. Initialization skipped.');
      return;
    }

    const finalOptions = {
      ...DEFAULT_CLERK_CONFIG,
      ...options,
    };

    this.#configuration.set(finalOptions);

    try {
      const { publishableKey, clerkOptions, debug, listenerCallback } = finalOptions;
      if (debug) {
        console.debug('[ClerkService] Initializing Clerk with options:', finalOptions);
      }

      const clerk = new Clerk(publishableKey);
      await clerk.load(clerkOptions);

      this.#clerkInstance.set(clerk);
      this.#initialized.set(true);
      this.#loaded.set(true);
      this.#user.set(clerk.user || null);
      this.#session.set(clerk.session || null);
      this.#organization.set(clerk.organization || null);

      this.#unsubscribeCallbacks.push(
        clerk.addListener(({ user, session, organization, client }) => {
          this.#user.set(user || null);
          this.#session.set(session || null);
          this.#organization.set(organization || null);
          this.#client.set(client);
        })
      );

      if (listenerCallback) {
        const unsubscribe = clerk.addListener(listenerCallback);
        this.#unsubscribeCallbacks.push(unsubscribe);
      }

      if (debug) {
        console.debug('[ClerkService] Clerk initialized successfully.');
      }
    } catch (error) {
      console.error('[ClerkService] Error during Clerk initialization:', error);
      throw error;
    }
  }

  public getSignInUrl(props?: SignInProps): string {
    const clerk = this.clerk();
    return clerk.buildSignInUrl(props);
  }

  public getSignUpUrl(props?: SignUpProps): string {
    const clerk = this.clerk();
    return clerk.buildSignUpUrl(props);
  }
}
