import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { SignUpProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-sign-up',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkSignUp implements AfterViewInit, OnDestroy {
  public readonly props = input<SignUpProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService.clerk().mountSignUp(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountSignUp(this.elementRef().nativeElement);
  }
}
