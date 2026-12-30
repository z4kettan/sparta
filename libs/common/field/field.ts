import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, input, type Signal } from '@angular/core';
import type { ValidationError } from '@angular/forms/signals';
import { BrnFieldA11yService } from '@spartan-ng/brain/field';
import { HlmField, HlmFieldLabel } from '@spartan-ng/helm/field';
import { errorMessage } from './error-message';

/** What the frame needs from a field. Every `FieldControl` has it. */
interface FramedControl {
  label: Signal<string>;
  hint: Signal<string | undefined>;
  hideLabel: Signal<boolean>;
  inputId: Signal<string>;
  field: Signal<
    () => {
      errors: Signal<readonly ValidationError[]>;
      invalid: Signal<boolean>;
      touched: Signal<boolean>;
    }
  >;
}

/**
 * The label, hint and error messages around a form control. Used to build the other fields.
 * Errors show once the control was visited, or the form was submitted.
 */
@Component({
  selector: 'ui-field',
  imports: [HlmFieldLabel, NgTemplateOutlet],
  hostDirectives: [HlmField],
  template: `
    <ng-template #controlSlot><ng-content /></ng-template>

    <ng-template #labelText>
      <label
        hlmFieldLabel
        [id]="control().inputId() + '-label'"
        [for]="control().inputId()"
        [class.sr-only]="control().hideLabel()"
        >{{ control().label() }}</label
      >
    </ng-template>

    <ng-template #messages>
      @if (control().hint(); as hint) {
        <p class="text-muted-foreground text-sm" [id]="hintId()">{{ hint }}</p>
      }
      @if (valueText(); as text) {
        <span class="sr-only" [id]="valueId()">{{ text }}</span>
      }
      @if (errors().length) {
        <div role="alert" class="text-destructive text-sm" [id]="errorId()">
          @for (error of errors(); track $index) {
            <p>{{ errorMessage(error) }}</p>
          }
        </div>
      }
    </ng-template>

    @switch (layout()) {
      @case ('stacked') {
        @if (aside(); as aside) {
          <div class="flex items-baseline justify-between gap-4">
            <ng-container [ngTemplateOutlet]="labelText" />
            <span class="text-muted-foreground text-sm tabular-nums">{{ aside }}</span>
          </div>
        } @else {
          <ng-container [ngTemplateOutlet]="labelText" />
        }
        <ng-container [ngTemplateOutlet]="controlSlot" />
        <ng-container [ngTemplateOutlet]="messages" />
      }
      @default {
        <div
          class="flex items-start gap-3"
          [class]="layout() === 'control-last' ? 'flex-row-reverse justify-between' : ''"
        >
          <ng-container [ngTemplateOutlet]="controlSlot" />
          <div class="flex min-w-0 flex-col gap-1">
            <ng-container [ngTemplateOutlet]="labelText" />
            <ng-container [ngTemplateOutlet]="messages" />
          </div>
        </div>
      }
    }
  `,
})
export class Field {
  readonly control = input.required<FramedControl>();
  readonly layout = input<'stacked' | 'control-first' | 'control-last'>('stacked');
  /** Shown at the end of the label's line, such as a slider's value. */
  readonly aside = input<string>();
  /** The current value, for a control whose value screen readers would otherwise miss. */
  readonly valueText = input<string>();

  protected readonly hintId = computed(() => `${this.control().inputId()}-hint`);
  protected readonly valueId = computed(() => `${this.control().inputId()}-value`);
  protected readonly errorId = computed(() => `${this.control().inputId()}-error`);
  protected readonly errors = computed(() => {
    const state = this.control().field()();
    return state.touched() && state.invalid() ? state.errors() : [];
  });
  protected readonly errorMessage = errorMessage;

  constructor() {
    // Spartan's controls read this service to fill in their aria-describedby.
    const describedBy = inject(BrnFieldA11yService);
    const describe = (id: Signal<string>, shown: () => boolean) =>
      effect((onCleanup) => {
        if (!shown()) return;
        const current = id();
        describedBy.registerDescription(current);
        onCleanup(() => describedBy.unregisterDescription(current));
      });
    describe(this.valueId, () => !!this.valueText());
    describe(this.hintId, () => !!this.control().hint());
    describe(this.errorId, () => this.errors().length > 0);
  }
}
