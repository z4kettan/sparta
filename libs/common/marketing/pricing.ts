import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import type { SiteLink } from './link';

export interface Plan {
  readonly name: string;
  readonly price: string;
  /** What the price is for, such as "a month". */
  readonly per: string;
  readonly features: readonly string[];
  readonly action: SiteLink;
  /** Gives the plan the main button colour. */
  readonly recommended?: boolean;
}

/** Plans side by side. */
@Component({
  selector: 'ui-pricing',
  imports: [HlmButton, NgIcon],
  providers: [provideIcons({ lucideCheck })],
  host: { class: 'block' },
  template: `
    <ul class="grid gap-6 md:auto-cols-fr md:grid-flow-col">
      @for (plan of plans(); track plan.name) {
        <li
          class="bg-card flex flex-col gap-6 rounded-xl border p-6 sm:p-8"
          [class.border-foreground]="plan.recommended"
        >
          <h3 class="text-xl font-bold">{{ plan.name }}</h3>
          <p class="flex flex-wrap items-baseline gap-x-2">
            <span class="text-5xl font-extrabold tracking-tight">{{ plan.price }}</span>
            <span class="text-muted-foreground">{{ plan.per }}</span>
          </p>
          <ul class="flex flex-col gap-3">
            @for (feature of plan.features; track feature) {
              <li class="flex gap-3">
                <ng-icon name="lucideCheck" class="mt-1 shrink-0" aria-hidden="true" />
                {{ feature }}
              </li>
            }
          </ul>
          <a
            hlmBtn
            class="mt-auto h-12 px-6 text-base"
            [variant]="plan.recommended ? 'default' : 'outline'"
            [href]="plan.action.href"
          >
            {{ plan.action.label }}
          </a>
        </li>
      }
    </ul>
  `,
})
export class Pricing {
  readonly plans = input.required<readonly Plan[]>();
}
