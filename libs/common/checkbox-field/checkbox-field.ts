import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { Field, FieldControl } from '@common/field';
import { HlmCheckbox } from '@spartan-ng/helm/checkbox';

/** A yes or no choice that is saved with the form, such as accepting terms. */
@Component({
  selector: 'ui-checkbox-field',
  imports: [Field, FormField, HlmCheckbox],
  host: { class: 'block' },
  template: `
    <ui-field layout="control-first" [control]="this">
      <hlm-checkbox class="mt-px" [inputId]="inputId()" [formField]="field()" />
    </ui-field>
  `,
})
export class CheckboxField extends FieldControl<boolean> {}
