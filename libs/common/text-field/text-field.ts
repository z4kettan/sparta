import { booleanAttribute, Component, computed, input, signal } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { Field, FieldControl } from '@common/field';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye, lucideEyeOff } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';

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
  imports: [Field, FormField, HlmInputGroupImports, NgIcon],
  providers: [provideIcons({ lucideEye, lucideEyeOff })],
  host: { class: 'block' },
  template: `
    <ui-field [control]="this">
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
    </ui-field>
  `,
})
export class TextField extends FieldControl<string> {
  /** A password field also gets a button to show the password. */
  readonly type = input<'text' | 'email' | 'password' | 'search' | 'tel' | 'url'>('text');
  readonly placeholder = input<string>();
  readonly autocomplete = input<string>();
  readonly size = input<'default' | 'lg'>('default');
  /** Announces the field as required. Only needed when the form uses a custom rule for it. */
  readonly required = input(false, { transform: booleanAttribute });

  protected readonly revealed = signal(false);
  protected readonly shownType = computed(() =>
    this.type() === 'password' && this.revealed() ? 'text' : this.type(),
  );
}
