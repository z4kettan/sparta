import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { Customer, CustomerDetails, SAMPLE_CUSTOMERS } from './customers.data';

const STORAGE_KEY = 'sparta.customers';

/** Keeps customers in this browser. Replace the storage with API calls when there is a backend. */
@Service()
export class CustomerStore {
  private readonly storage = inject(DOCUMENT).defaultView?.localStorage;
  private readonly _customers = signal(this.load());

  readonly customers = this._customers.asReadonly();

  add(details: CustomerDetails): void {
    const id = Math.max(0, ...this._customers().map((customer) => customer.id)) + 1;
    this.save([{ ...details, id, spent: 0 }, ...this._customers()]);
  }

  update(id: number, details: CustomerDetails): void {
    this.save(
      this._customers().map((customer) =>
        customer.id === id ? { ...customer, ...details } : customer,
      ),
    );
  }

  remove(id: number): void {
    this.save(this._customers().filter((customer) => customer.id !== id));
  }

  private save(customers: readonly Customer[]): void {
    this.storage?.setItem(STORAGE_KEY, JSON.stringify(customers));
    this._customers.set(customers);
  }

  private load(): readonly Customer[] {
    try {
      const saved: unknown = JSON.parse(this.storage?.getItem(STORAGE_KEY) ?? 'null');
      return Array.isArray(saved) ? saved : SAMPLE_CUSTOMERS;
    } catch {
      return SAMPLE_CUSTOMERS;
    }
  }
}
