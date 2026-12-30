import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { DataTable, type RowKey, TableCell, type TableColumn } from '@common/data-table';
import { HlmBadge } from '@spartan-ng/helm/badge';

interface Phone {
  id: number;
  model: string;
  condition: 'Like new' | 'Good' | 'Fair';
  storage: number;
  price: number;
}

const PHONES: Phone[] = [
  ['Pixel 8', 'Like new', 128, 389],
  ['Galaxy S23', 'Good', 256, 415],
  ['iPhone 13', 'Good', 128, 365],
  ['Xperia 5 IV', 'Fair', 128, 240],
  ['OnePlus 11', 'Like new', 256, 430],
  ['iPhone 14 Pro', 'Fair', 256, 540],
  ['Pixel 7a', 'Good', 128, 229],
  ['Galaxy A54', 'Like new', 128, 215],
  ['Moto Edge 40', 'Good', 256, 260],
  ['Xiaomi 13', 'Fair', 256, 310],
  ['iPhone 12 mini', 'Fair', 64, 195],
  ['Galaxy Z Flip 5', 'Good', 512, 498],
].map(([model, condition, storage, price], index) => ({
  id: index + 1,
  model,
  condition,
  storage,
  price,
})) as Phone[];

@Component({
  selector: 'app-showcase-table',
  imports: [CurrencyPipe, DataTable, HlmBadge, TableCell],
  template: `
    <ui-data-table
      label="Phones"
      pageSize="5"
      selectable
      [rows]="phones"
      [columns]="columns"
      [rowKey]="keyOf"
      [(selected)]="selected"
    >
      <span *uiCell="'condition' of phones; let phone" hlmBadge variant="secondary">{{
        phone.condition
      }}</span>
      <ng-container *uiCell="'price' of phones; let phone">{{
        phone.price | currency: 'USD' : 'symbol' : '1.0-0'
      }}</ng-container>
    </ui-data-table>
    <p class="text-muted-foreground pt-4 text-sm" role="status">
      {{ selected().size }} selected, {{ total() | currency: 'USD' : 'symbol' : '1.0-0' }} in total
    </p>
  `,
})
export class ShowcaseTable {
  protected readonly phones = PHONES;
  protected readonly keyOf = (phone: Phone) => phone.id;
  protected readonly columns: TableColumn<Phone>[] = [
    { id: 'model', label: 'Model', value: ({ model }) => model, sortable: true },
    { id: 'condition', label: 'Condition', value: ({ condition }) => condition, sortable: true },
    { id: 'storage', label: 'Storage (GB)', value: ({ storage }) => storage, align: 'end' },
    { id: 'price', label: 'Price', value: ({ price }) => price, sortable: true, align: 'end' },
  ];
  protected readonly selected = signal<ReadonlySet<RowKey>>(new Set());
  protected readonly total = computed(() =>
    PHONES.filter(({ id }) => this.selected().has(id)).reduce((sum, { price }) => sum + price, 0),
  );
}
