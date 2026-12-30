import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, FormRoot, validate } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmSelectImports } from '@spartan-ng/helm/select';
import { CustomerStore } from './customer-store';
import { type Customer, CUSTOMER_STATUSES, type CustomerDetails } from './customers.data';

export interface CustomerFormContext {
  /** The customer to edit. Leave out to add a new one. */
  customer?: Customer;
}

/** Dialog content for adding or editing a customer. Closes with the details when saved. */
@Component({
  selector: 'app-customer-form',
  imports: [
    FormField,
    FormRoot,
    HlmButton,
    HlmDialogImports,
    HlmFieldImports,
    HlmInput,
    HlmSelectImports,
  ],
  templateUrl: './customer-form.html',
})
export class CustomerForm {
  private readonly dialog = inject<BrnDialogRef<CustomerDetails>>(BrnDialogRef);
  private readonly store = inject(CustomerStore);

  protected readonly customer = injectBrnDialogContext<CustomerFormContext>().customer;
  protected readonly statuses = CUSTOMER_STATUSES;

  private readonly model = signal<CustomerDetails>({
    name: this.customer?.name ?? '',
    company: this.customer?.company ?? '',
    email: this.customer?.email ?? '',
    status: this.customer?.status ?? 'Lead',
  });

  protected readonly customerForm = form(
    this.model,
    (path) => {
      validate(path.name, ({ value }) =>
        value().trim() ? undefined : { kind: 'required', message: 'Enter a name.' },
      );
      validate(path.email, ({ value }) =>
        value().trim() ? undefined : { kind: 'required', message: 'Enter an email.' },
      );
      email(path.email, { message: 'Enter a valid email, like name@example.com.' });
      validate(path.email, ({ value }) =>
        this.isTaken(value())
          ? { kind: 'taken', message: 'Another customer already has this email.' }
          : undefined,
      );
    },
    {
      submission: {
        action: async () => {
          const { name, company, email, status } = this.model();
          this.dialog.close({
            name: name.trim(),
            company: company.trim(),
            email: email.trim(),
            status,
          });
        },
      },
    },
  );

  private isTaken(address: string): boolean {
    const wanted = address.trim().toLowerCase();
    return this.store
      .customers()
      .some(({ id, email }) => id !== this.customer?.id && email.toLowerCase() === wanted);
  }
}
