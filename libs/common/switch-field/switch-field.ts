import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { Field, FieldControl } from '@common/field';
import { HlmSwitch } from '@spartan-ng/helm/switch';

/** Turns a setting on or off. */
@Component({
  selector: 'ui-switch-field',
  imports: [Field, FormField, HlmSwitch],
  host: { class: 'block' },
  template: `
    <ui-field layout="control-last" [control]="this">
      <hlm-switch [inputId]="inputId()" [formField]="field()" />
    </ui-field>
  `,
})
export class SwitchField extends FieldControl<boolean> {}
