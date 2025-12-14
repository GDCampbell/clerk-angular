import { Directive, HostListener, inject, input } from '@angular/core';
import { SignInProps } from '@clerk/types';
import { ClerkService } from '../clerk-service';

@Directive({
  selector: '[clrkSignInModal]',
})
export class ClerkSignInModalDirective {
  public readonly options = input<SignInProps>();
  private readonly clerk = inject(ClerkService).clerk;

  @HostListener('click', ['$event'])
  public onClick(event: Event): void {
    event.preventDefault();
    this.clerk().openSignIn(this.options());
  }
}
