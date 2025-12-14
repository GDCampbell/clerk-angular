import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { UserButtonProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-user-button',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkUserButton implements AfterViewInit, OnDestroy {
  public readonly props = input<UserButtonProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService.clerk().mountUserButton(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountUserButton(this.elementRef().nativeElement);
  }
}
