import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { UserProfileProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-user-profile',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkUserProfile implements AfterViewInit, OnDestroy {
  public readonly props = input<UserProfileProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService.clerk().mountUserProfile(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountUserProfile(this.elementRef().nativeElement);
  }
}
