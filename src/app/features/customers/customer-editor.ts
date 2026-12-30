import { inject, Service } from '@angular/core';
import { Confirm } from '@common/modal';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { filter, map, type Observable } from 'rxjs';
import { CustomerForm, type CustomerFormContext } from './customer-form';
import { CustomerStore } from './customer-store';
import type { Customer, CustomerDetails } from './customers.data';

/** Opens the customer form and saves the result, and asks before a customer is deleted. */
@Service()
export class CustomerEditor {
  private readonly confirm = inject(Confirm);
  private readonly dialogs = inject(HlmDialogService);
  private readonly store = inject(CustomerStore);

  /** Emits the new customer's id. Nothing is emitted when the form is cancelled. */
  add(): Observable<number> {
    return this.openForm({}).pipe(
      map((details) => {
        const id = this.store.add(details);
        toast.success(`${details.name} added`);
        return id;
      }),
    );
  }

  /** Focus returns to `trigger` when the form closes. */
  edit(customer: Customer, trigger: HTMLElement): Observable<void> {
    return this.openForm({ customer }, trigger).pipe(
      map((details) => {
        this.store.update(customer.id, details);
        toast.success(`${details.name} updated`);
      }),
    );
  }

  /** Focus returns to `trigger` when the question closes. */
  confirmRemove(customer: Customer, trigger: HTMLElement): Promise<boolean> {
    return this.confirm.ask(
      {
        title: `Delete ${customer.name}?`,
        message: 'Their notes, tasks and activity are deleted too. This can’t be undone.',
        confirmLabel: 'Delete',
        destructive: true,
      },
      trigger,
    );
  }

  private openForm(
    context: CustomerFormContext,
    restoreFocus: HTMLElement | true = true,
  ): Observable<CustomerDetails> {
    return this.dialogs
      .open<CustomerDetails, CustomerFormContext>(CustomerForm, {
        context,
        restoreFocus,
        closeOnOutsidePointerEvents: false,
      })
      .closed$.pipe(filter((details) => details !== undefined));
  }
}
