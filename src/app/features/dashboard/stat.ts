import { formatCurrency, formatNumber, formatPercent } from '@angular/common';
import { Component, computed, input, LOCALE_ID, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowDown, lucideArrowUp } from '@ng-icons/lucide';

/** One headline number with its change against last year. A `div`, because `dl` allows no other wrapper. */
@Component({
  selector: 'div[appStat]',
  imports: [NgIcon],
  providers: [provideIcons({ lucideArrowDown, lucideArrowUp })],
  host: { class: 'bg-card flex flex-col gap-1 p-5' },
  template: `
    <dt class="text-muted-foreground text-sm">{{ label() }}</dt>
    <dd class="text-2xl font-semibold tracking-tight">{{ formattedValue() }}</dd>
    <dd class="flex items-center gap-1 text-sm">
      <ng-icon [name]="change() < 0 ? 'lucideArrowDown' : 'lucideArrowUp'" aria-hidden="true" />
      <span class="sr-only">{{ change() < 0 ? 'Down' : 'Up' }}</span>
      <span class="font-medium">{{ formattedChange() }}</span>
      <span class="text-muted-foreground">vs last year</span>
    </dd>
  `,
})
export class Stat {
  private readonly locale = inject(LOCALE_ID);

  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly previous = input.required<number>();
  readonly currency = input(false);

  protected readonly change = computed(() => this.value() / this.previous() - 1);
  protected readonly formattedChange = computed(() =>
    formatPercent(Math.abs(this.change()), this.locale, '1.1-1'),
  );
  protected readonly formattedValue = computed(() =>
    this.currency()
      ? formatCurrency(this.value(), this.locale, '$', 'USD', '1.0-0')
      : formatNumber(this.value(), this.locale, '1.0-0'),
  );
}
