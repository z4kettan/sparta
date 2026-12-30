import { Component, computed, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { Field, FieldControl, type FieldOption } from '@common/field';
import { HlmSelectImports } from '@spartan-ng/helm/select';

/** Picks one value from a short list. Use `ui-combobox-field` for a long one. */
@Component({
  selector: 'ui-select-field',
  imports: [Field, FormField, HlmSelectImports],
  host: { class: 'block' },
  template: `
    <ui-field [control]="this">
      <hlm-select [formField]="untypedField()" [itemToString]="labelOf">
        <hlm-select-trigger class="w-full" [buttonId]="inputId()">
          <hlm-select-value [placeholder]="placeholder()" />
        </hlm-select-trigger>
        <hlm-select-content *hlmSelectPortal>
          <hlm-select-group>
            @for (option of options(); track option.value) {
              <hlm-select-item [value]="option.value">{{ option.label }}</hlm-select-item>
            }
          </hlm-select-group>
        </hlm-select-content>
      </hlm-select>
    </ui-field>
  `,
})
export class SelectField<T> extends FieldControl<T> {
  readonly options = input.required<readonly FieldOption<NonNullable<T>>[]>();
  readonly placeholder = input('Select');

  /** Angular can't check `[formField]` against a generic type. */
  protected readonly untypedField = computed(() => this.field() as unknown as FieldTree<unknown>);
  protected readonly labelOf = (value: unknown) =>
    this.options().find((option) => option.value === value)?.label ?? '';
}
