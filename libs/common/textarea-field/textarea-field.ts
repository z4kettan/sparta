import { booleanAttribute, Component, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { Field, FieldControl } from '@common/field';
import { HlmTextarea } from '@spartan-ng/helm/textarea';

/** A box for longer text. It grows as you type. */
@Component({
  selector: 'ui-textarea-field',
  imports: [Field, FormField, HlmTextarea],
  host: { class: 'block' },
  template: `
    <ui-field [control]="this">
      <textarea
        hlmTextarea
        class="field-sizing-content min-h-20"
        [id]="inputId()"
        [attr.placeholder]="placeholder()"
        [attr.aria-required]="required() || field()().required() || null"
        [formField]="field()"
      ></textarea>
    </ui-field>
  `,
})
export class TextareaField extends FieldControl<string> {
  readonly placeholder = input<string>();
  /** Announces the field as required. Only needed when the form uses a custom rule for it. */
  readonly required = input(false, { transform: booleanAttribute });
}
