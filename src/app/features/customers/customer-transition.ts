import { Service, signal } from '@angular/core';

/**
 * Remembers which customer was opened last. Only that customer's avatar and name
 * move between the list and the details page (`vt-customer-*` in styles.css).
 */
@Service()
export class CustomerTransition {
  readonly customerId = signal<number | undefined>(undefined);
}
