import { booleanAttribute, Component, computed, inject, input, LOCALE_ID } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { Field, FieldControl } from '@common/field';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDatePickerImports } from '@spartan-ng/helm/date-picker';

/** A date the user can pick with one click, such as "Tomorrow". */
export interface DateShortcut {
  label: string;
  date: Date;
}

/** Picks a date from a calendar. The value is null when no date is picked. */
@Component({
  selector: 'ui-date-field',
  imports: [Field, FormField, HlmButton, HlmDatePickerImports],
  host: { class: 'block' },
  template: `
    <ui-field [control]="this" [valueText]="valueText()">
      <hlm-date-picker
        #picker
        align="start"
        autoCloseOnSelect
        [popoverLabel]="label()"
        [formField]="field()"
        [formatDate]="formatDate()"
        [minDate]="min()"
        [maxDate]="max()"
      >
        <hlm-date-picker-trigger class="w-full" [buttonId]="inputId()">{{
          placeholder()
        }}</hlm-date-picker-trigger>
        @if (shortcuts().length || clearable()) {
          <div hlmDatePickerHeader class="flex flex-wrap gap-1 border-b p-2">
            @for (shortcut of shortcuts(); track shortcut.label) {
              <button
                hlmBtn
                type="button"
                size="xs"
                variant="secondary"
                (click)="set(shortcut.date); picker.close()"
              >
                {{ shortcut.label }}
              </button>
            }
            @if (clearable()) {
              <button
                hlmBtn
                type="button"
                size="xs"
                variant="ghost"
                (click)="set(null); picker.close()"
              >
                Clear
              </button>
            }
          </div>
        }
      </hlm-date-picker>
    </ui-field>
  `,
})
export class DateField extends FieldControl<Date | null> {
  private readonly defaultFormat = new Intl.DateTimeFormat(inject(LOCALE_ID), {
    dateStyle: 'medium',
  });

  readonly placeholder = input('Pick a date');
  readonly shortcuts = input<readonly DateShortcut[]>([]);
  /** Adds a button that removes the date. */
  readonly clearable = input(false, { transform: booleanAttribute });
  readonly min = input<Date>();
  readonly max = input<Date>();
  readonly formatDate = input((date: Date) => this.defaultFormat.format(date));

  protected readonly valueText = computed(() => {
    const date = this.field()().value();
    return date ? this.formatDate()(date) : this.placeholder();
  });

  protected set(date: Date | null): void {
    this.field()().value.set(date);
  }
}
