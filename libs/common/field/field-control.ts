import { booleanAttribute, Directive, input } from '@angular/core';
import type { FieldTree } from '@angular/forms/signals';

let nextId = 0;

/** One choice in a select or combobox. */
export interface FieldOption<T> {
  value: T;
  label: string;
}

/** The inputs that every form field has. Extend it to make a new kind of field. */
@Directive()
export abstract class FieldControl<T> {
  /** The form field to edit, such as `form.email`. Its rules decide which errors show. */
  readonly field = input.required<FieldTree<T>>();
  readonly label = input.required<string>();
  /** Help text under the control. */
  readonly hint = input<string>();
  /** Keeps the label for screen readers only. */
  readonly hideLabel = input(false, { transform: booleanAttribute });
  readonly inputId = input(`ui-field-${nextId++}`);
}
