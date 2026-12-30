import { Component, computed, input } from '@angular/core';

/** The Sparta shield. Pass `progress` (0-100) to turn its rim into a progress ring. */
@Component({
  selector: 'app-emblem',
  host: { class: 'block aspect-square' },
  template: `
    <svg viewBox="0 0 48 48" fill="none" class="size-full" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="22"
        stroke="currentColor"
        stroke-width="2"
        [attr.stroke-opacity]="progress() === null ? 1 : 0.18"
      />
      @if (progress() !== null) {
        <circle
          cx="24"
          cy="24"
          r="22"
          stroke="var(--chart-1)"
          stroke-width="2"
          pathLength="100"
          stroke-dasharray="100"
          transform="rotate(-90 24 24)"
          [attr.stroke-dashoffset]="offset()"
        />
      }
      <path d="M14 34 24 12l10 22" stroke="currentColor" stroke-width="4.5" />
    </svg>
  `,
})
export class Emblem {
  readonly progress = input<number | null>(null);
  protected readonly offset = computed(() => 100 - (this.progress() ?? 0));
}
