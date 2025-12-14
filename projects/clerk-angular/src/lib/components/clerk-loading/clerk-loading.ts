import { Component, computed, contentChild, inject, TemplateRef } from '@angular/core';
import { ClerkService } from '../../clerk-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'clrk-loading',
  imports: [CommonModule],
  template: `
    @if (isLoading()) {
      <ng-container [ngTemplateOutlet]="loading()"></ng-container>
    } @else if (loaded()) {
      <ng-container [ngTemplateOutlet]="loaded()"></ng-container>
    }
  `,
})
export class ClerkLoading {
  protected readonly loading = contentChild.required<TemplateRef<unknown>>('loading');
  protected readonly loaded = contentChild<TemplateRef<unknown>>('loaded');
  protected readonly clerkService = inject(ClerkService);
  protected readonly isLoading = computed(() => !this.clerkService.isLoaded());
}
