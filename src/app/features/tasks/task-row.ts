import { Component, computed, inject, input, LOCALE_ID, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePencil, lucideTrash2 } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCheckbox } from '@spartan-ng/helm/checkbox';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmTooltip } from '@spartan-ng/helm/tooltip';
import { describeDay, today } from '../../shared/day';
import type { Customer } from '../customers/customers.data';
import type { Task } from './tasks.data';

@Component({
  selector: 'app-task-row',
  imports: [HlmButton, HlmCheckbox, HlmItemImports, HlmTooltip, NgIcon, RouterLink],
  providers: [provideIcons({ lucidePencil, lucideTrash2 })],
  host: { class: 'block' },
  template: `
    <div hlmItem variant="outline" class="flex-nowrap">
      <hlm-checkbox
        class="motion-check"
        [inputId]="checkboxId()"
        [checked]="done()"
        (checkedChange)="doneChange.emit($event)"
      />
      <div hlmItemContent class="min-w-0 gap-0.5">
        <label class="font-medium wrap-anywhere" [for]="checkboxId()">
          <span
            class="motion-strike"
            [class.text-muted-foreground]="done()"
            [attr.data-struck]="done()"
            >{{ task().title }}</span
          >
        </label>
        @if (due() || customer()) {
          <p class="text-muted-foreground flex flex-wrap gap-x-3 text-xs">
            @if (due(); as due) {
              <span [class.text-destructive]="late()">{{ due }}</span>
            }
            @if (customer(); as customer) {
              <a
                class="focus-visible:ring-ring/50 rounded-sm underline underline-offset-4 outline-none focus-visible:ring-3"
                [routerLink]="['/customers', customer.id]"
                >{{ customer.name }}</a
              >
            }
          </p>
        }
      </div>
      <div hlmItemActions class="gap-0">
        <button
          #editButton
          hlmBtn
          type="button"
          variant="ghost"
          size="icon-sm"
          hlmTooltip="Edit task"
          [attr.aria-label]="'Edit ' + task().title"
          (click)="edit.emit(editButton)"
        >
          <ng-icon name="lucidePencil" />
        </button>
        <button
          hlmBtn
          type="button"
          variant="ghost"
          size="icon-sm"
          hlmTooltip="Delete task"
          [attr.aria-label]="'Delete ' + task().title"
          (click)="remove.emit()"
        >
          <ng-icon name="lucideTrash2" />
        </button>
      </div>
    </div>
  `,
})
export class TaskRow {
  private readonly locale = inject(LOCALE_ID);

  readonly task = input.required<Task>();
  /** Shown as a link. Leave out on the customer's own page. */
  readonly customer = input<Customer>();

  readonly doneChange = output<boolean>();
  /** Emits the edit button, so focus can return to it. */
  readonly edit = output<HTMLElement>();
  readonly remove = output();

  protected readonly checkboxId = computed(() => `task-${this.task().id}`);
  protected readonly done = computed(() => this.task().completedAt !== null);
  protected readonly due = computed(() => {
    const { due } = this.task();
    return due && describeDay(due, this.locale);
  });
  protected readonly late = computed(() => {
    const { due } = this.task();
    return !this.done() && due !== null && due < today();
  });
}
