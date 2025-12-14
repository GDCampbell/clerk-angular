import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ClerkService } from './clerk-service';

export const ClerkAuthGuard: CanActivateFn = async (route, state) => {
  const clerkService = inject(ClerkService);

  if (!clerkService.isSignedIn()) {
    await clerkService.clerk()?.redirectToSignIn({
      signInForceRedirectUrl: state.url,
    });
    return false;
  }
  const clerkDbJwt = '__clerk_db_jwt';
  const clerkHandshake = '__clerk_handshake';

  if (!state.url.includes(clerkDbJwt) && !state.url.includes(clerkHandshake)) {
    return true;
  }

  console.log('[ClerkGuard] Cleaning URL of Clerk parameters. ', state.url);
  const url = new URL(state.url);
  const searchParams = url.searchParams;

  searchParams.delete(clerkDbJwt);
  searchParams.delete(clerkHandshake);

  const cleanedUrl = url.toString();
  console.log(`[ClerkGuard] Cleaned URL: ${cleanedUrl}`);
  inject(Router).navigateByUrl(cleanedUrl, { replaceUrl: true });
  return false;
};
