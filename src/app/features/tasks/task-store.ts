import { computed, DOCUMENT, inject, Service, signal } from '@angular/core';
import { today } from '../../shared/day';
import { newId } from '../../shared/new-id';
import { sampleTasks, type Task, type TaskDetails } from './tasks.data';

const STORAGE_KEY = 'sparta.tasks';

/** Keeps tasks in this browser. Replace the storage with API calls when there is a backend. */
@Service()
export class TaskStore {
  private readonly storage = inject(DOCUMENT).defaultView?.localStorage;
  private readonly _tasks = signal(this.load());

  /** Soonest first. Tasks without a date come last. */
  readonly tasks = computed(() => [...this._tasks()].sort(compareTasks));

  /** Open tasks that are due today or late. */
  readonly dueCount = computed(() => {
    const now = today();
    return this._tasks().filter(({ completedAt, due }) => !completedAt && due && due <= now).length;
  });

  add(details: TaskDetails): void {
    this.restore({ ...details, id: newId(), completedAt: null, createdAt: Date.now() });
  }

  update(id: string, changes: Partial<TaskDetails>): void {
    this.change(id, changes);
  }

  setDone(id: string, done: boolean): void {
    this.change(id, { completedAt: done ? Date.now() : null });
  }

  remove(id: string): void {
    this.save(this._tasks().filter((task) => task.id !== id));
  }

  removeForCustomer(customerId: number): void {
    this.save(this._tasks().filter((task) => task.customerId !== customerId));
  }

  /** Puts back a deleted task. */
  restore(task: Task): void {
    this.save([...this._tasks(), task]);
  }

  private change(id: string, changes: Partial<Task>): void {
    this.save(this._tasks().map((task) => (task.id === id ? { ...task, ...changes } : task)));
  }

  private save(tasks: readonly Task[]): void {
    this.storage?.setItem(STORAGE_KEY, JSON.stringify(tasks));
    this._tasks.set(tasks);
  }

  private load(): readonly Task[] {
    try {
      const saved: unknown = JSON.parse(this.storage?.getItem(STORAGE_KEY) ?? 'null');
      return Array.isArray(saved) ? saved : sampleTasks();
    } catch {
      return sampleTasks();
    }
  }
}

function compareTasks(a: Task, b: Task): number {
  if (a.due !== b.due) {
    if (!a.due) return 1;
    if (!b.due) return -1;
    return a.due < b.due ? -1 : 1;
  }
  return a.createdAt - b.createdAt;
}
