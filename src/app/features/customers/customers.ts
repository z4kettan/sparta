import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch } from '@ng-icons/lucide';
import { HlmBadge, type BadgeVariants } from '@spartan-ng/helm/badge';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';
import { PageHeading } from '../../shared/page-heading';
import { CUSTOMERS, CustomerStatus } from './customers.data';

const ALL = 'All';

@Component({
  selector: 'app-customers',
  imports: [
    CurrencyPipe,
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
  providers: [provideIcons({ lucideSearch })],
  host: { class: 'contents' },
  templateUrl: './customers.html',
})
export class Customers {
  protected readonly statuses = [ALL, 'Lead', 'Active', 'Inactive'];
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

    return CUSTOMERS.filter(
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
}
