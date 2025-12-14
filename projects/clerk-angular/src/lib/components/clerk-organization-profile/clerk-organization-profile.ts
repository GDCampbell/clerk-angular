import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { OrganizationProfileProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-organization-profile',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkOrganizationProfile implements AfterViewInit, OnDestroy {
  public readonly props = input<OrganizationProfileProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService
      .clerk()
      .mountOrganizationProfile(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountOrganizationProfile(this.elementRef().nativeElement);
  }
}
