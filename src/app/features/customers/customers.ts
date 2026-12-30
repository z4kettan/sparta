import { CurrencyPipe } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataTable, TableCell, type TableColumn } from '@common/data-table';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideSearch } from '@ng-icons/lucide';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';
import { PageHeading } from '../../shared/page-heading';
import { CustomerActions } from './customer-actions';
import { CustomerEditor } from './customer-editor';
import { CustomerStatusBadge } from './customer-status-badge';
import { CustomerStore } from './customer-store';
import { CustomerTransition } from './customer-transition';
import { type Customer, CUSTOMER_STATUSES, initials } from './customers.data';

const ALL = 'All';

@Component({
  selector: 'app-customers',
  imports: [
    CurrencyPipe,
    CustomerActions,
    CustomerStatusBadge,
    DataTable,
    HlmAvatarImports,
    HlmButton,
    HlmCardImports,
    HlmEmptyImports,
    HlmInputGroupImports,
    HlmToggleGroupImports,
    NgIcon,
    PageHeading,
    RouterLink,
    TableCell,
  ],
  providers: [provideIcons({ lucidePlus, lucideSearch })],
  host: { class: 'contents' },
  templateUrl: './customers.html',
})
export class Customers {
  private readonly editor = inject(CustomerEditor);
  private readonly injector = inject(Injector);
  private readonly heading = viewChild.required(PageHeading, { read: ElementRef });

  protected readonly store = inject(CustomerStore);
  protected readonly opened = inject(CustomerTransition).customerId;
  protected readonly statuses = [ALL, ...CUSTOMER_STATUSES];
  protected readonly initials = initials;
  protected readonly keyOf = (customer: Customer) => customer.id;
  protected readonly columns: TableColumn<Customer>[] = [
    { id: 'name', label: 'Name', value: ({ name }) => name, sortable: true, class: 'font-medium' },
    { id: 'company', label: 'Company', value: ({ company }) => company, sortable: true },
    { id: 'email', label: 'Email', value: ({ email }) => email, class: 'text-muted-foreground' },
    { id: 'status', label: 'Status', value: ({ status }) => status, sortable: true },
    {
      id: 'spent',
      label: 'Total spent',
      value: ({ spent }) => spent,
      sortable: true,
      align: 'end',
    },
    { id: 'actions', label: 'Actions', hideLabel: true, align: 'end' },
  ];

  protected readonly search = signal('');
  protected readonly status = signal(ALL);
  /** The customer added on this visit, whose row is highlighted as it appears. */
  protected readonly addedId = signal<number | undefined>(undefined);

  protected readonly customers = computed(() => {
    const query = this.search().trim().toLowerCase();
    const status = this.status();

    return this.store
      .customers()
      .filter(
        (customer) =>
          (status === ALL || customer.status === status) &&
          `${customer.name} ${customer.company} ${customer.email}`.toLowerCase().includes(query),
      );
  });

  protected setStatus(value: unknown): void {
    if (typeof value === 'string') this.status.set(value);
  }

  protected clearFilters(): void {
    this.search.set('');
    this.status.set(ALL);
  }

  protected add(): void {
    this.editor.add().subscribe((id) => {
      this.addedId.set(id);
      this.clearFilters();
    });
  }

  protected edit(customer: Customer, trigger: HTMLElement): void {
    this.editor.edit(customer, trigger).subscribe(() => this.keepFocus());
  }

  protected remove(customer: Customer): void {
    this.store.remove(customer.id);
    toast.success(`${customer.name} deleted`);
    this.keepFocus();
  }

  /** The focused row may have just left the table. If so, move focus to the page heading. */
  private keepFocus(): void {
    afterNextRender(
      () => {
        const heading: HTMLElement = this.heading().nativeElement;
        const { activeElement, body } = heading.ownerDocument;
        if (!activeElement || activeElement === body) heading.focus();
      },
      { injector: this.injector },
    );
  }
}
