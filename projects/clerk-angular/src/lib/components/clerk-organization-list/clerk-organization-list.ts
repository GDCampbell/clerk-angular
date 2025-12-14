import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { OrganizationListProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-organization-list',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkOrganizationList implements AfterViewInit, OnDestroy {
  public readonly props = input<OrganizationListProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService.clerk().mountOrganizationList(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk().unmountOrganizationList(this.elementRef().nativeElement);
  }
}
