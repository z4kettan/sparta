import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFlag, lucidePencil, lucideStickyNote, lucideUserPlus } from '@ng-icons/lucide';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { Timestamp } from '../../shared/timestamp';
import type { Activity } from './customers.data';

/** A timeline of everything that happened to a customer, newest first. */
@Component({
  selector: 'app-customer-activity',
  imports: [HlmItemImports, NgIcon, Timestamp],
  providers: [provideIcons({ lucideFlag, lucidePencil, lucideStickyNote, lucideUserPlus })],
  template: `
    @if (activity().length) {
      <ol class="flex max-w-2xl flex-col">
        @for (entry of activity(); track entry.id; let index = $index, last = $last) {
          <li hlmItem class="motion-rise relative px-0" [style.--motion-order]="index">
            @if (!last) {
              <span
                class="bg-border absolute start-4 top-1/2 h-full w-px"
                aria-hidden="true"
              ></span>
            }
            <div
              hlmItemMedia
              variant="icon"
              class="bg-muted text-muted-foreground relative size-8 rounded-full"
            >
              <ng-icon [name]="icons[entry.kind]" aria-hidden="true" />
            </div>
            <div hlmItemContent class="wrap-anywhere">{{ entry.text }}</div>
            <app-timestamp [at]="entry.at" />
          </li>
        }
      </ol>
    } @else {
      <p class="text-muted-foreground">Nothing yet. Changes and notes will show up here.</p>
    }
  `,
})
export class CustomerActivity {
  readonly activity = input.required<readonly Activity[]>();

  protected readonly icons: Record<Activity['kind'], string> = {
    added: 'lucideUserPlus',
    edited: 'lucidePencil',
    status: 'lucideFlag',
    note: 'lucideStickyNote',
  };
}
