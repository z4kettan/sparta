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
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideSearch } from '@ng-icons/lucide';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmBadge, type BadgeVariants } from '@spartan-ng/helm/badge';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';
import { PageHeading } from '../../shared/page-heading';
import { CustomerActions } from './customer-actions';
import { CustomerForm, type CustomerFormContext } from './customer-form';
import { CustomerStore } from './customer-store';
import {
  type Customer,
  CUSTOMER_STATUSES,
  type CustomerDetails,
  type CustomerStatus,
} from './customers.data';

const ALL = 'All';

@Component({
  selector: 'app-customers',
  imports: [
    CurrencyPipe,
    CustomerActions,
    HlmBadge,
    HlmButton,
    HlmCardImports,
    HlmEmptyImports,
    HlmInputGroupImports,
    HlmTableImports,
    HlmToggleGroupImports,
    NgIcon,
    PageHeading,
  ],
  providers: [provideIcons({ lucidePlus, lucideSearch })],
  host: { class: 'contents' },
  templateUrl: './customers.html',
})
export class Customers {
  private readonly dialogs = inject(HlmDialogService);
  private readonly injector = inject(Injector);
  private readonly heading = viewChild.required(PageHeading, { read: ElementRef });

  protected readonly store = inject(CustomerStore);
  protected readonly statuses = [ALL, ...CUSTOMER_STATUSES];
  protected readonly badges: Record<CustomerStatus, BadgeVariants['variant']> = {
    Lead: 'outline',
    Active: 'default',
    Inactive: 'secondary',
  };

  protected readonly search = signal('');
  protected readonly status = signal(ALL);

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
    this.openForm({}, (details) => {
      this.store.add(details);
      this.clearFilters();
      toast.success(`${details.name} added`);
    });
  }

  protected edit(customer: Customer, trigger: HTMLElement): void {
    this.openForm(
      { customer },
      (details) => {
        this.store.update(customer.id, details);
        toast.success(`${details.name} updated`);
        this.keepFocus();
      },
      trigger,
    );
  }

  protected remove(customer: Customer): void {
    this.store.remove(customer.id);
    toast.success(`${customer.name} deleted`);
    this.keepFocus();
  }

  private openForm(
    context: CustomerFormContext,
    save: (details: CustomerDetails) => void,
    restoreFocus: HTMLElement | true = true,
  ): void {
    this.dialogs
      .open<CustomerDetails, CustomerFormContext>(CustomerForm, {
        context,
        restoreFocus,
        closeOnOutsidePointerEvents: false,
      })
      .closed$.subscribe((details) => {
        if (details) save(details);
      });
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
