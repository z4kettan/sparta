import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { HlmBadge, type BadgeVariants } from '@spartan-ng/helm/badge';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { Order, OrderStatus } from './dashboard.data';

@Component({
  selector: 'app-orders-table',
  imports: [CurrencyPipe, HlmBadge, HlmTableImports],
  template: `
    <div hlmTableContainer tabindex="0" role="region" aria-label="Recent orders">
      <table hlmTable>
        <thead hlmTHead>
          <tr hlmTr>
            <th hlmTh scope="col">Order</th>
            <th hlmTh scope="col">Customer</th>
            <th hlmTh scope="col">Date</th>
            <th hlmTh scope="col">Status</th>
            <th hlmTh scope="col" class="text-end">Total</th>
          </tr>
        </thead>
        <tbody hlmTBody>
          @for (order of orders(); track order.id) {
            <tr hlmTr>
              <td hlmTd class="tabular-nums">#{{ order.id }}</td>
              <td hlmTd class="font-medium">{{ order.customer }}</td>
              <td hlmTd class="text-muted-foreground">{{ order.date }}</td>
              <td hlmTd>
                <span hlmBadge [variant]="badges[order.status]">{{ order.status }}</span>
              </td>
              <td hlmTd class="text-end tabular-nums">{{ order.total | currency }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class OrdersTable {
  readonly orders = input.required<readonly Order[]>();

  protected readonly badges: Record<OrderStatus, BadgeVariants['variant']> = {
    Paid: 'secondary',
    Pending: 'outline',
    Refunded: 'destructive',
  };
}
