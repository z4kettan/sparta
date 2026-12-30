import { booleanAttribute, Component, computed, input, signal } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye, lucideEyeOff } from '@ng-icons/lucide';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { errorMessage } from './error-message';

let nextId = 0;

/**
 * A text input with its label, hint and error messages.
 *
 *     <ui-text-field label="Email" type="email" [field]="form.email" />
 *
 * Set the rules on the form with `required`, `email` and so on. Rules without a message get a
 * standard one. To add an icon or button, put an `hlmInputGroupAddon` element inside.
 */
@Component({
  selector: 'ui-text-field',
  imports: [FormField, HlmFieldImports, HlmInputGroupImports, NgIcon],
  providers: [provideIcons({ lucideEye, lucideEyeOff })],
  host: { class: 'block' },
  template: `
    <div hlmField>
      <label hlmFieldLabel [for]="inputId()">{{ label() }}</label>
      <div hlmInputGroup [class]="size() === 'lg' ? 'h-10' : ''">
        <input
          hlmInputGroupInput
          class="h-full rounded-[inherit]"
          [id]="inputId()"
          [type]="shownType()"
          [attr.autocomplete]="autocomplete()"
          [attr.placeholder]="placeholder()"
          [attr.aria-required]="required() || field()().required() || null"
          [formField]="field()"
        />
        <ng-content select="[hlmInputGroupAddon]" />
        @if (type() === 'password') {
          <div hlmInputGroupAddon align="inline-end">
            <button
              hlmInputGroupButton
              size="icon-xs"
              aria-label="Show password"
              [attr.aria-pressed]="revealed()"
              (click)="revealed.set(!revealed())"
            >
              <ng-icon [name]="revealed() ? 'lucideEyeOff' : 'lucideEye'" />
            </button>
          </div>
        }
      </div>
      @if (hint(); as hint) {
        <p hlmFieldDescription>{{ hint }}</p>
      }
      @for (error of field()().errors(); track error.kind) {
        <hlm-field-error [validator]="error.kind">{{ errorMessage(error) }}</hlm-field-error>
      }
    </div>
  `,
})
export class TextField {
  readonly field = input.required<FieldTree<string>>();
  readonly label = input.required<string>();
  /** A password field also gets a button to show the password. */
  readonly type = input<'text' | 'email' | 'password' | 'search' | 'tel' | 'url'>('text');
  /** Help text under the input. */
  readonly hint = input<string>();
  readonly placeholder = input<string>();
  readonly autocomplete = input<string>();
  readonly size = input<'default' | 'lg'>('default');
  /** Announces the field as required. Only needed when the form uses a custom rule for it. */
  readonly required = input(false, { transform: booleanAttribute });
  readonly inputId = input(`ui-text-field-${nextId++}`);

  protected readonly revealed = signal(false);
  protected readonly shownType = computed(() =>
    this.type() === 'password' && this.revealed() ? 'text' : this.type(),
  );
  protected readonly errorMessage = errorMessage;
}
