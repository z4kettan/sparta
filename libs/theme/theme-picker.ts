import { Component, inject, linkedSignal, signal } from '@angular/core';
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';
import { type Style, STYLES, Theme } from './theme';

const DESCRIPTIONS: Record<Style, string> = {
  nova: 'Compact, with gently rounded corners',
  vega: 'Roomier, with light shadows',
  lyra: 'Square corners and small text',
  maia: 'Soft and round, with more space',
  mira: 'The most compact, for busy screens',
  luma: 'Very round, with deeper shadows',
};

/** Lets the user pick one of Spartan's styles. It applies right away and is remembered. */
@Component({
  selector: 'ui-theme-picker',
  imports: [HlmRadioGroupImports],
  host: { class: 'block' },
  template: `
    <hlm-radio-group
      class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Style"
      [value]="selected()"
      (valueChange)="pick($event)"
    >
      @for (style of styles; track style) {
        <label
          class="hover:bg-muted/50 flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors"
          [class.border-primary]="selected() === style"
        >
          <hlm-radio class="mt-0.5" [value]="style">
            <hlm-radio-indicator indicator />
          </hlm-radio>
          <span class="flex flex-col gap-1">
            <span class="text-sm font-medium capitalize">{{ style }}</span>
            <span class="text-muted-foreground text-sm">{{ descriptions[style] }}</span>
          </span>
        </label>
      }
    </hlm-radio-group>
    <p role="status" class="text-destructive text-sm">{{ problem() }}</p>
  `,
})
export class ThemePicker {
  private readonly theme = inject(Theme);
  protected readonly styles = STYLES;
  protected readonly descriptions = DESCRIPTIONS;
  /** The picked style. It goes back to the one in use if the new one can't be loaded. */
  protected readonly selected = linkedSignal(this.theme.style);
  protected readonly problem = signal('');

  protected async pick(value: unknown): Promise<void> {
    const style = STYLES.find((name) => name === value);
    if (!style) return;
    this.problem.set('');
    this.selected.set(style);
    try {
      await this.theme.setStyle(style);
    } catch {
      this.selected.set(this.theme.style());
      this.problem.set(`The ${style} style could not be loaded. Check your connection.`);
    }
  }
}
