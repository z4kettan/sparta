import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, input, numberAttribute } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePencil, lucideTrash2 } from '@ng-icons/lucide';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmBreadcrumbImports } from '@spartan-ng/helm/breadcrumb';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { PageHeading } from '../../shared/page-heading';
import { TaskList } from '../tasks/task-list';
import { TaskStore } from '../tasks/task-store';
import { CustomerActivity } from './customer-activity';
import { CustomerContact } from './customer-contact';
import { CustomerEditor } from './customer-editor';
import { CustomerNotes } from './customer-notes';
import { CustomerStatusBadge } from './customer-status-badge';
import { CustomerStore } from './customer-store';
import { CustomerTransition } from './customer-transition';
import { type Customer, initials } from './customers.data';

@Component({
  selector: 'app-customer-page',
  imports: [
    CurrencyPipe,
    CustomerActivity,
    CustomerContact,
    CustomerNotes,
    CustomerStatusBadge,
    HlmAvatarImports,
    HlmBreadcrumbImports,
    HlmButton,
    HlmCardImports,
    HlmEmptyImports,
    HlmTabsImports,
    NgIcon,
    PageHeading,
    RouterLink,
    TaskList,
  ],
  providers: [provideIcons({ lucidePencil, lucideTrash2 })],
  host: { class: 'contents' },
  templateUrl: './customer-page.html',
})
export class CustomerPage {
  private readonly editor = inject(CustomerEditor);
  private readonly router = inject(Router);
  private readonly store = inject(CustomerStore);
  private readonly tasks = inject(TaskStore).tasks;

  /** From the address: /customers/:id. */
  readonly id = input.required({ transform: numberAttribute });

  protected readonly customer = computed(() =>
    this.store.customers().find((customer) => customer.id === this.id()),
  );
  protected readonly openTasks = computed(
    () => this.tasks().filter((task) => task.customerId === this.id() && !task.completedAt).length,
  );
  protected readonly initials = initials;

  constructor() {
    const title = inject(Title);
    const { customerId } = inject(CustomerTransition);
    effect(() => customerId.set(this.id()));
    effect(() => title.setTitle(`${this.customer()?.name ?? 'Customer not found'} · Sparta`));
  }

  protected edit(customer: Customer, trigger: HTMLElement): void {
    this.editor.edit(customer, trigger).subscribe();
  }

  protected async remove(customer: Customer, trigger: HTMLElement): Promise<void> {
    if (!(await this.editor.confirmRemove(customer, trigger))) return;
    // Leave first, so this page doesn't flash "Customer not found".
    await this.router.navigateByUrl('/customers', { replaceUrl: true });
    this.store.remove(customer.id);
    toast.success(`${customer.name} deleted`);
  }
}
