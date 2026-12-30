import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { email, form, FormRoot, minLength, required, validate } from '@angular/forms/signals';
import { CheckboxField } from '@common/checkbox-field';
import { ComboboxField } from '@common/combobox-field';
import { DateField } from '@common/date-field';
import { SelectField } from '@common/select-field';
import { type NumberRange, RangeField, SliderField } from '@common/slider-field';
import { SwitchField } from '@common/switch-field';
import { TextField } from '@common/text-field';
import { TextareaField } from '@common/textarea-field';
import { HlmButton } from '@spartan-ng/helm/button';
import { daysFromToday } from '../../shared/day';

const toOptions = (labels: string[]) => labels.map((label) => ({ value: label, label }));

/** Every form field in one form. Submit it empty to see the errors. */
@Component({
  selector: 'app-showcase-form',
  imports: [
    CheckboxField,
    ComboboxField,
    DateField,
    FormRoot,
    HlmButton,
    JsonPipe,
    RangeField,
    SelectField,
    SliderField,
    SwitchField,
    TextareaField,
    TextField,
  ],
  template: `
    <form class="flex flex-col gap-6" [formRoot]="demo">
      <div class="grid items-start gap-x-6 gap-y-5 md:grid-cols-2">
        <ui-text-field
          label="Email"
          type="email"
          hint="We only use it for the receipt."
          placeholder="name@example.com"
          [field]="demo.email"
        />
        <ui-text-field
          label="Password"
          type="password"
          autocomplete="new-password"
          [field]="demo.password"
        />
        <ui-select-field
          label="Condition"
          placeholder="Pick a condition"
          [options]="conditions"
          [field]="demo.condition"
        />
        <ui-combobox-field
          label="Brand"
          placeholder="Search brands"
          clearable
          [options]="brands"
          [field]="demo.brand"
        />
        <ui-date-field
          label="Delivery date"
          clearable
          [min]="today"
          [shortcuts]="shortcuts"
          [field]="demo.delivery"
        />
        <ui-slider-field
          label="Battery health"
          min="50"
          [format]="percent"
          [field]="demo.battery"
        />
        <ui-range-field
          label="Price"
          max="1000"
          step="10"
          [format]="dollars"
          [field]="demo.price"
        />
        <ui-switch-field
          label="Price alerts"
          hint="Get an email when a price drops."
          [field]="demo.alerts"
        />
        <ui-textarea-field
          class="md:col-span-2"
          label="Message"
          placeholder="Anything we should know?"
          [field]="demo.message"
        />
        <ui-checkbox-field class="md:col-span-2" label="I accept the terms" [field]="demo.terms" />
      </div>
      <div class="flex gap-2">
        <button hlmBtn type="submit">Submit</button>
        <button hlmBtn type="button" variant="outline" (click)="reset()">Reset</button>
      </div>
    </form>
    <div role="status">
      @if (submitted(); as submitted) {
        <p class="pt-6 pb-2 text-sm font-medium">Submitted</p>
        <pre class="bg-muted rounded-lg p-4 text-xs whitespace-pre-wrap">{{
          submitted | json
        }}</pre>
      }
    </div>
  `,
})
export class ShowcaseForm {
  protected readonly today = daysFromToday(0);
  protected readonly shortcuts = [
    { label: 'Tomorrow', date: daysFromToday(1) },
    { label: 'In a week', date: daysFromToday(7) },
  ];
  protected readonly conditions = toOptions(['Like new', 'Good', 'Fair']);
  protected readonly brands = toOptions([
    'Apple',
    'Google',
    'Motorola',
    'Nokia',
    'OnePlus',
    'Samsung',
    'Sony',
    'Xiaomi',
  ]);
  protected readonly percent = (value: number) => `${value}%`;
  protected readonly dollars = (value: number) => `$${value}`;

  private readonly empty = {
    email: '',
    password: '',
    condition: null as string | null,
    brand: null as string | null,
    delivery: null as Date | null,
    battery: 80,
    price: [200, 600] as NumberRange,
    alerts: false,
    message: '',
    terms: false,
  };
  private readonly model = signal(this.empty);
  protected readonly submitted = signal<object | null>(null);

  protected readonly demo = form(
    this.model,
    (path) => {
      required(path.email);
      email(path.email);
      required(path.password);
      minLength(path.password, 8);
      required(path.condition, { message: 'Pick a condition.' });
      required(path.brand, { message: 'Pick a brand.' });
      required(path.delivery, { message: 'Pick a date.' });
      validate(path.terms, ({ value }) =>
        value() ? undefined : { kind: 'terms', message: 'Accept the terms to continue.' },
      );
    },
    {
      submission: {
        action: async () => this.submitted.set({ ...this.model(), password: '(hidden)' }),
      },
    },
  );

  protected reset(): void {
    this.demo().reset(this.empty);
    this.submitted.set(null);
  }
}
