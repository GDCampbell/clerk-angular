import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { SignInProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-sign-in',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkSignIn implements AfterViewInit, OnDestroy {
  public readonly props = input<SignInProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService.clerk().mountSignIn(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountSignIn(this.elementRef().nativeElement);
  }
}
