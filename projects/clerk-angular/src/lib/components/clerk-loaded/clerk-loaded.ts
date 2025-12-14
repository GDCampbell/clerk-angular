import { Component, contentChild, inject, TemplateRef } from '@angular/core';
import { ClerkService } from '../../clerk-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'clrk-loaded',
  imports: [CommonModule],
  template: `
    @if (isLoaded()) {
      <ng-container [ngTemplateOutlet]="loaded()"></ng-container>
    } @else if (notLoaded()) {
      <ng-container [ngTemplateOutlet]="notLoaded()"></ng-container>
    }
  `,
})
export class ClerkLoaded {
  protected readonly loaded = contentChild.required<TemplateRef<unknown>>('loaded');
  protected readonly notLoaded = contentChild<TemplateRef<unknown>>('notLoaded');
  protected readonly isLoaded = inject(ClerkService).isLoaded;
}
