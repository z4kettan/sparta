import { booleanAttribute, Component, computed, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { Field, FieldControl, type FieldOption } from '@common/field';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';

/** Picks one value from a long list, with search. The value is null when nothing is picked. */
@Component({
  selector: 'ui-combobox-field',
  imports: [Field, FormField, HlmComboboxImports],
  host: { class: 'block' },
  template: `
    <ui-field [control]="this">
      <hlm-combobox [formField]="untypedField()" [itemToString]="labelOf">
        <hlm-combobox-input
          class="w-full"
          triggerAriaLabel="Show options"
          clearAriaLabel="Clear choice"
          [inputId]="inputId()"
          [placeholder]="placeholder()"
          [showClear]="clearable()"
        />
        <hlm-combobox-content *hlmComboboxPortal>
          <hlm-combobox-empty>{{ emptyText() }}</hlm-combobox-empty>
          <div hlmComboboxList>
            @for (option of options(); track option.value) {
              <hlm-combobox-item [value]="option.value">{{ option.label }}</hlm-combobox-item>
            }
          </div>
        </hlm-combobox-content>
      </hlm-combobox>
    </ui-field>
  `,
})
export class ComboboxField<T> extends FieldControl<T | null> {
  readonly options = input.required<readonly FieldOption<T>[]>();
  readonly placeholder = input('Search');
  /** Shown when the search finds nothing. */
  readonly emptyText = input('Nothing matches.');
  readonly clearable = input(false, { transform: booleanAttribute });

  /** Angular can't check `[formField]` against a generic type. */
  protected readonly untypedField = computed(() => this.field() as unknown as FieldTree<unknown>);
  protected readonly labelOf = (value: unknown) =>
    this.options().find((option) => option.value === value)?.label ?? '';
}
