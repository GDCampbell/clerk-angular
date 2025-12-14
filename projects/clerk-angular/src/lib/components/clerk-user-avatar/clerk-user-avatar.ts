import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { UserAvatarProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-user-avatar',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkUserAvatar implements AfterViewInit, OnDestroy {
  public readonly props = input<UserAvatarProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService.clerk().mountUserAvatar(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountUserAvatar(this.elementRef().nativeElement);
  }
}
