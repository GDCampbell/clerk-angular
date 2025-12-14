import {
  computed,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import { SignInProps } from '@clerk/types';
import { ClerkService } from '../clerk-service';
import { isInternalRoute } from '../route-utils';

@Directive({
  selector: 'a[clrkSignInRedirect]',
})
export class ClerkSignInRedirectDirective implements OnInit {
  public readonly props = input<SignInProps>();
  public readonly useRouter = input<boolean>();

  private readonly clerkService = inject(ClerkService);
  private readonly elementRef: ElementRef<HTMLAnchorElement> = inject(
    ElementRef<HTMLAnchorElement>
  );
  private readonly router = inject(Router, { optional: true });
  private readonly destroyRef = inject(DestroyRef);

  private readonly signInUrl = computed(() => {
    return this.clerkService.getSignInUrl(this.props());
  });

  public ngOnInit(): void {
    effect(() => {
      this.elementRef.nativeElement.href = this.signInUrl();
    });

    if (this.router && this.useRouter() && isInternalRoute(this.signInUrl())) {
      const clickListener = (e: PointerEvent) => {
        e.preventDefault();
        const route = this.signInUrl().replace(window.location.origin, '');
        this.router?.navigateByUrl(route);
      };

      this.elementRef.nativeElement.addEventListener('click', clickListener);

      this.destroyRef.onDestroy(() => {
        this.elementRef.nativeElement.removeEventListener('click', clickListener);
      });
    }
  }
}
