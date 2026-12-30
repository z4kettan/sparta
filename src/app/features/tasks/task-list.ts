import { Component, computed, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucidePlus } from '@ng-icons/lucide';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';
import { today } from '../../shared/day';
import { CustomerStore } from '../customers/customer-store';
import type { Customer } from '../customers/customers.data';
import { TaskForm, type TaskFormContext } from './task-form';
import { TaskRow } from './task-row';
import { TaskStore } from './task-store';
import type { Task, TaskDetails } from './tasks.data';

/** How long a task stays in place after it is checked, so the check can be seen. */
const LINGER_MS = 700;

/** Tasks grouped by when they are due. Shows every task, or one customer's. */
@Component({
  selector: 'app-task-list',
  imports: [HlmButton, HlmEmptyImports, HlmToggleGroupImports, NgIcon, TaskRow],
  providers: [provideIcons({ lucideCheck, lucidePlus })],
  host: { class: 'flex flex-col gap-6 outline-none', tabindex: '-1' },
  templateUrl: './task-list.html',
})
export class TaskList {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly dialogs = inject(HlmDialogService);
  private readonly customers = inject(CustomerStore).customers;
  private readonly store = inject(TaskStore);
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();

  /** Limits the list to one customer. */
  readonly customerId = input<number>();

  protected readonly views = ['Open', 'Done'] as const;
  protected readonly view = signal<(typeof this.views)[number]>('Open');
  /** Tasks that were just checked or unchecked, and are about to leave this view. */
  private readonly lingering = signal<ReadonlySet<string>>(new Set());
  /** Off when the page opens or the view changes, so only changed rows move. */
  protected readonly animated = signal(false);

  private readonly tasks = computed(() => {
    const customerId = this.customerId();
    const tasks = this.store.tasks();
    return customerId === undefined
      ? tasks
      : tasks.filter((task) => task.customerId === customerId);
  });
  protected readonly hasTasks = computed(() => this.tasks().length > 0);

  protected readonly groups = computed(() => {
    const showDone = this.view() === 'Done';
    const lingering = this.lingering();
    const visible = this.tasks().filter(
      ({ id, completedAt }) => (completedAt !== null) === showDone || lingering.has(id),
    );
    if (showDone) {
      const newestFirst = visible.sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));
      return visible.length ? [{ label: 'Done', tasks: newestFirst }] : [];
    }
    const now = today();
    return [
      { label: 'Overdue', tasks: visible.filter(({ due }) => due && due < now) },
      { label: 'Today', tasks: visible.filter(({ due }) => due === now) },
      { label: 'Upcoming', tasks: visible.filter(({ due }) => due && due > now) },
      { label: 'No date', tasks: visible.filter(({ due }) => !due) },
    ].filter(({ tasks }) => tasks.length);
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));
  }

  protected setView(value: unknown): void {
    const view = this.views.find((option) => option === value);
    if (!view) return;
    this.animated.set(false);
    this.lingering.set(new Set());
    this.view.set(view);
  }

  /** The customer to link to. Not needed on the customer's own page. */
  protected customerOf(task: Task): Customer | undefined {
    if (this.customerId() !== undefined) return undefined;
    return this.customers().find(({ id }) => id === task.customerId);
  }

  protected setDone(task: Task, done: boolean): void {
    this.lingering.update((ids) => new Set(ids).add(task.id));
    this.store.setDone(task.id, done);
    if (done) {
      this.offerUndo('Task done', () => this.store.setDone(task.id, false));
    }
    const timer = setTimeout(() => {
      this.timers.delete(timer);
      this.release(task.id);
    }, LINGER_MS);
    this.timers.add(timer);
  }

  protected add(): void {
    this.openForm({ customerId: this.customerId() }, (details) => {
      this.setView('Open');
      this.animated.set(true);
      this.store.add(details);
      toast.success('Task added');
    });
  }

  protected edit(task: Task, trigger: HTMLElement): void {
    this.openForm(
      { task },
      (details) => {
        this.animated.set(true);
        this.store.update(task.id, details);
        toast.success('Task updated');
      },
      trigger,
    );
  }

  protected remove(task: Task): void {
    this.animated.set(true);
    this.store.remove(task.id);
    this.host.focus({ preventScroll: true });
    this.offerUndo('Task deleted', () => this.store.restore(task));
  }

  private release(id: string): void {
    // The row is about to go. Keep focus nearby if it was in that row.
    const row = this.host.querySelector(`[data-task="${id}"]`);
    if (row?.contains(this.host.ownerDocument.activeElement)) {
      this.host.focus({ preventScroll: true });
    }
    this.animated.set(true);
    this.lingering.update((ids) => new Set([...ids].filter((other) => other !== id)));
  }

  private offerUndo(message: string, undo: () => void): void {
    toast.success(message, { action: { label: 'Undo', onClick: undo } });
  }

  private openForm(
    context: TaskFormContext,
    save: (details: TaskDetails) => void,
    restoreFocus: HTMLElement | true = true,
  ): void {
    this.dialogs
      .open<TaskDetails, TaskFormContext>(TaskForm, {
        context,
        restoreFocus,
        closeOnOutsidePointerEvents: false,
      })
      .closed$.subscribe((details) => {
        if (details) save(details);
      });
  }
}
