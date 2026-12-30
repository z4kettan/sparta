import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { DataTable, TableCell, type TableColumn } from '@common/data-table';
import { HlmBadge, type BadgeVariants } from '@spartan-ng/helm/badge';
import { Order, OrderStatus } from './dashboard.data';

@Component({
  selector: 'app-orders-table',
  imports: [CurrencyPipe, DataTable, HlmBadge, TableCell],
  template: `
    <ui-data-table label="Recent orders" [rows]="orders()" [columns]="columns" [rowKey]="keyOf">
      <span *uiCell="'status' of orders(); let order" hlmBadge [variant]="badges[order.status]">{{
        order.status
      }}</span>
      <ng-container *uiCell="'total' of orders(); let order">{{
        order.total | currency
      }}</ng-container>
    </ui-data-table>
  `,
})
export class OrdersTable {
  readonly orders = input.required<readonly Order[]>();

  protected readonly keyOf = (order: Order) => order.id;
  protected readonly columns: TableColumn<Order>[] = [
    { id: 'id', label: 'Order', value: ({ id }) => `#${id}`, class: 'tabular-nums' },
    { id: 'customer', label: 'Customer', value: ({ customer }) => customer, class: 'font-medium' },
    { id: 'date', label: 'Date', value: ({ date }) => date, class: 'text-muted-foreground' },
    { id: 'status', label: 'Status', value: ({ status }) => status },
    { id: 'total', label: 'Total', value: ({ total }) => total, sortable: true, align: 'end' },
  ];
  protected readonly badges: Record<OrderStatus, BadgeVariants['variant']> = {
    Paid: 'secondary',
    Pending: 'outline',
    Refunded: 'destructive',
  };
}
