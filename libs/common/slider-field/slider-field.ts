import { Component, computed, input, numberAttribute } from '@angular/core';
import { Field, FieldControl } from '@common/field';
import { HlmSlider } from '@spartan-ng/helm/slider';

/** Picks a number by dragging. */
@Component({
  selector: 'ui-slider-field',
  imports: [Field, HlmSlider],
  host: { class: 'block' },
  template: `
    <ui-field [control]="this" [aside]="format()(field()().value())">
      <hlm-slider
        class="py-2"
        [aria-labelledby]="inputId() + '-label'"
        [value]="values()"
        [disabled]="field()().disabled()"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        (valueChange)="field()().value.set($event[0])"
        (focusout)="field()().markAsTouched()"
      />
    </ui-field>
  `,
})
export class SliderField extends FieldControl<number> {
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  /** Turns the number into text, for example to add a currency. */
  readonly format = input((value: number) => `${value}`);

  protected readonly values = computed(() => [this.field()().value()]);
}

/** The lowest and highest number of a range. */
export type NumberRange = readonly [from: number, to: number];

/** Picks a range between two numbers, such as a price from 100 to 500. */
@Component({
  selector: 'ui-range-field',
  imports: [Field, HlmSlider],
  host: { class: 'block' },
  template: `
    <ui-field [control]="this" [aside]="text()">
      <div role="group" [attr.aria-labelledby]="inputId() + '-label'">
        <hlm-slider
          class="py-2"
          [value]="values()"
          [disabled]="field()().disabled()"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          (valueChange)="field()().value.set([$event[0], $event[1]])"
          (focusout)="field()().markAsTouched()"
        />
      </div>
    </ui-field>
  `,
})
export class RangeField extends FieldControl<NumberRange> {
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  /** Turns each number into text, for example to add a currency. */
  readonly format = input((value: number) => `${value}`);

  protected readonly values = computed(() => [...this.field()().value()]);
  protected readonly text = computed(() => this.values().map(this.format()).join(' – '));
}
