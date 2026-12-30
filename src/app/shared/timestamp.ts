import { Component, computed, inject, input, LOCALE_ID } from '@angular/core';

/** A date and time, such as "Dec 30, 2026, 3:01 PM". Smaller than Angular's DatePipe. */
@Component({
  selector: 'app-timestamp',
  host: { class: 'text-muted-foreground text-xs' },
  template: `<time [attr.datetime]="iso()">{{ text() }}</time>`,
})
export class Timestamp {
  private readonly format = new Intl.DateTimeFormat(inject(LOCALE_ID), {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  /** Milliseconds since 1970. */
  readonly at = input.required<number>();

  protected readonly text = computed(() => this.format.format(this.at()));
  protected readonly iso = computed(() => new Date(this.at()).toISOString());
}
