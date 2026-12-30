import { Component, computed, signal } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';
import { PageHeading } from '../../shared/page-heading';
import { CHANNELS, MonthRow, MONTHS, ORDERS } from './dashboard.data';
import { OrdersTable } from './orders-table';
import { RevenueChart } from './revenue-chart';
import { Stat } from './stat';

type NumericKey = Exclude<keyof MonthRow, 'month'>;

const RANGES = [
  { value: '3', label: '3 months' },
  { value: '6', label: '6 months' },
  { value: '12', label: '12 months' },
];

@Component({
  selector: 'app-dashboard',
  imports: [
    HlmCardImports,
    HlmProgressImports,
    HlmToggleGroupImports,
    OrdersTable,
    PageHeading,
    RevenueChart,
    Stat,
  ],
  host: { class: 'contents' },
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected readonly ranges = RANGES;
  protected readonly orders = ORDERS;
  protected readonly channels = CHANNELS;

  protected readonly range = signal('12');
  protected readonly rows = computed(() => MONTHS.slice(-Number(this.range())));

  protected readonly stats = computed(() => {
    const total = (key: NumericKey) => this.rows().reduce((sum, row) => sum + row[key], 0);
    const revenue = total('revenue');
    const lastRevenue = total('lastYearRevenue');
    const orders = total('orders');
    const lastOrders = total('lastYearOrders');

    return [
      { label: 'Revenue', value: revenue, previous: lastRevenue, currency: true },
      { label: 'Orders', value: orders, previous: lastOrders, currency: false },
      {
        label: 'Average order',
        value: revenue / orders,
        previous: lastRevenue / lastOrders,
        currency: true,
      },
      {
        label: 'New customers',
        value: total('customers'),
        previous: total('lastYearCustomers'),
        currency: false,
      },
    ];
  });

  protected setRange(value: unknown): void {
    if (typeof value === 'string') this.range.set(value);
  }
}
