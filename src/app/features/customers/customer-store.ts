import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { newId } from '../../shared/new-id';
import { TaskStore } from '../tasks/task-store';
import {
  type Activity,
  type Customer,
  type CustomerDetails,
  type Note,
  SAMPLE_CUSTOMERS,
} from './customers.data';

const STORAGE_KEY = 'sparta.customers';

/** Keeps customers in this browser. Replace the storage with API calls when there is a backend. */
@Service()
export class CustomerStore {
  private readonly storage = inject(DOCUMENT).defaultView?.localStorage;
  private readonly tasks = inject(TaskStore);
  private readonly _customers = signal(this.load());

  readonly customers = this._customers.asReadonly();

  /** Returns the new customer's id. */
  add(details: CustomerDetails): number {
    const id = Math.max(0, ...this._customers().map((customer) => customer.id)) + 1;
    const activity = [newActivity('added', 'Customer added')];
    this.save([{ ...details, id, spent: 0, notes: [], activity }, ...this._customers()]);
    return id;
  }

  update(id: number, details: CustomerDetails): void {
    this.change(id, (customer) => ({
      ...customer,
      ...details,
      activity: [...describeChanges(customer, details), ...customer.activity],
    }));
  }

  /** Deletes the customer and their tasks. */
  remove(id: number): void {
    this.tasks.removeForCustomer(id);
    this.save(this._customers().filter((customer) => customer.id !== id));
  }

  addNote(id: number, text: string): void {
    const note = { id: newId(), text, createdAt: Date.now() };
    this.changeNotes(id, 'Note added', (notes) => [note, ...notes]);
  }

  updateNote(id: number, noteId: string, text: string): void {
    this.changeNotes(id, 'Note edited', (notes) =>
      notes.map((note) => (note.id === noteId ? { ...note, text } : note)),
    );
  }

  removeNote(id: number, noteId: string): void {
    this.changeNotes(id, 'Note deleted', (notes) => notes.filter((note) => note.id !== noteId));
  }

  /** Puts a deleted note back where it was. */
  restoreNote(id: number, note: Note): void {
    this.changeNotes(id, 'Note restored', (notes) =>
      [...notes, note].sort((a, b) => b.createdAt - a.createdAt),
    );
  }

  private changeNotes(
    id: number,
    text: string,
    change: (notes: readonly Note[]) => readonly Note[],
  ): void {
    this.change(id, (customer) => ({
      ...customer,
      notes: change(customer.notes),
      activity: [newActivity('note', text), ...customer.activity],
    }));
  }

  private change(id: number, change: (customer: Customer) => Customer): void {
    this.save(
      this._customers().map((customer) => (customer.id === id ? change(customer) : customer)),
    );
  }

  private save(customers: readonly Customer[]): void {
    this.storage?.setItem(STORAGE_KEY, JSON.stringify(customers));
    this._customers.set(customers);
  }

  private load(): readonly Customer[] {
    try {
      const saved: unknown = JSON.parse(this.storage?.getItem(STORAGE_KEY) ?? 'null');
      if (!Array.isArray(saved)) return SAMPLE_CUSTOMERS;
      // Customers saved before notes and activity existed have neither.
      return saved.map((customer: Customer) => ({
        ...customer,
        notes: customer.notes ?? [],
        activity: customer.activity ?? [],
      }));
    } catch {
      return SAMPLE_CUSTOMERS;
    }
  }
}

function newActivity(kind: Activity['kind'], text: string): Activity {
  return { id: newId(), kind, text, at: Date.now() };
}

function describeChanges(before: Customer, after: CustomerDetails): Activity[] {
  const changes: Activity[] = [];
  if (before.status !== after.status) {
    changes.push(newActivity('status', `Status changed from ${before.status} to ${after.status}`));
  }
  if (before.name !== after.name) {
    changes.push(newActivity('edited', `Name changed to ${after.name}`));
  }
  if (before.email !== after.email) {
    changes.push(newActivity('edited', `Email changed to ${after.email}`));
  }
  if (before.company !== after.company) {
    const text = after.company ? `Company changed to ${after.company}` : 'Company removed';
    changes.push(newActivity('edited', text));
  }
  return changes;
}
