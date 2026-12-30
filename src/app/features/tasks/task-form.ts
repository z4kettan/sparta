import { Component, inject, LOCALE_ID, signal } from '@angular/core';
import { form, FormField, FormRoot, validate } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmDatePickerImports } from '@spartan-ng/helm/date-picker';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInput } from '@spartan-ng/helm/input';
import { daysFromToday, describeDay, fromDay, toDay } from '../../shared/day';
import { CustomerStore } from '../customers/customer-store';
import type { Task, TaskDetails } from './tasks.data';

export interface TaskFormContext {
  /** The task to edit. Leave out to add a new one. */
  task?: Task;
  /** The customer a new task starts with. */
  customerId?: number;
}

/** Dialog content for adding or editing a task. Closes with the details when saved. */
@Component({
  selector: 'app-task-form',
  imports: [
    FormField,
    FormRoot,
    HlmButton,
    HlmComboboxImports,
    HlmDatePickerImports,
    HlmDialogImports,
    HlmFieldImports,
    HlmInput,
  ],
  templateUrl: './task-form.html',
})
export class TaskForm {
  private readonly dialog = inject<BrnDialogRef<TaskDetails>>(BrnDialogRef);
  private readonly context = injectBrnDialogContext<TaskFormContext>();
  private readonly locale = inject(LOCALE_ID);

  protected readonly task = this.context.task;
  protected readonly customers = inject(CustomerStore).customers;
  protected readonly shortcuts = [
    { label: 'Today', date: daysFromToday(0) },
    { label: 'Tomorrow', date: daysFromToday(1) },
    { label: 'In a week', date: daysFromToday(7) },
  ];

  private readonly model = signal<{ title: string; due: Date | null; customerId: number | null }>({
    title: this.task?.title ?? '',
    due: this.task?.due ? fromDay(this.task.due) : null,
    customerId: this.task?.customerId ?? this.context.customerId ?? null,
  });

  protected readonly taskForm = form(
    this.model,
    (path) => {
      validate(path.title, ({ value }) =>
        value().trim() ? undefined : { kind: 'required', message: 'Enter a task.' },
      );
    },
    {
      submission: {
        action: async () => {
          const { title, due, customerId } = this.model();
          this.dialog.close({ title: title.trim(), due: due && toDay(due), customerId });
        },
      },
    },
  );

  protected readonly formatDate = (date: Date) => describeDay(toDay(date), this.locale);
  protected readonly customerName = (id: number) =>
    this.customers().find((customer) => customer.id === id)?.name ?? '';
}
