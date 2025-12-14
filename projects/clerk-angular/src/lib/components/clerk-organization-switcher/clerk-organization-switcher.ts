import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { OrganizationSwitcherProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-organization-switcher',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkOrganizationSwitcher implements AfterViewInit, OnDestroy {
  public readonly props = input<OrganizationSwitcherProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService
      .clerk()
      .mountOrganizationSwitcher(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountOrganizationSwitcher(this.elementRef().nativeElement);
  }
}
