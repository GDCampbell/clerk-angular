import { AfterViewInit, Component, ElementRef, inject, input, OnDestroy, viewChild } from '@angular/core';
import { CreateOrganizationProps } from '@clerk/types';
import { ClerkService } from '../../clerk-service';

@Component({
  selector: 'clrk-create-organization',
  imports: [],
  template: `<div #ref></div>`,
})
export class ClerkCreateOrganization implements AfterViewInit, OnDestroy{
  public readonly props = input<CreateOrganizationProps>();
  private readonly elementRef = viewChild.required<ElementRef<HTMLDivElement>>('ref');
  private readonly clerkService = inject(ClerkService);

  public ngAfterViewInit(): void {
    this.clerkService.clerk()
    .mountCreateOrganization(this.elementRef().nativeElement, this.props());
  }

  public ngOnDestroy(): void {
    this.clerkService.clerk()
    .unmountCreateOrganization(this.elementRef().nativeElement);
  }
}
