import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DataTable, type RowKey } from './data-table';
import { sortRows, type TableColumn } from './sort-rows';
import { TableCell } from './table-cell';

interface Item {
  id: number;
  name: string;
  price: number | null;
}

const COLUMNS: TableColumn<Item>[] = [
  { id: 'name', label: 'Name', value: ({ name }) => name, sortable: true },
  { id: 'price', label: 'Price', value: ({ price }) => price, sortable: true },
];
const ITEMS: Item[] = [
  { id: 1, name: 'item 10', price: 9 },
  { id: 2, name: 'Item 2', price: null },
  { id: 3, name: 'item 1', price: 100 },
];

describe('sortRows', () => {
  const ids = (column: string, direction: 'asc' | 'desc') =>
    sortRows(ITEMS, COLUMNS, { column, direction }, 'en-US').map(({ id }) => id);

  it('sorts text the way people read it', () => {
    expect(ids('name', 'asc')).toEqual([3, 2, 1]);
  });

  it('sorts numbers by size and keeps blanks last both ways', () => {
    expect(ids('price', 'asc')).toEqual([1, 3, 2]);
    expect(ids('price', 'desc')).toEqual([3, 1, 2]);
  });
});

@Component({
  imports: [DataTable, TableCell],
  template: `
    <ui-data-table
      label="Items"
      pageSize="2"
      selectable
      [rows]="rows()"
      [columns]="columns"
      [rowKey]="keyOf"
      [(selected)]="selected"
    >
      <b *uiCell="'name' of rows(); let item">{{ item.name }}!</b>
      <p uiTableEmpty>No items</p>
    </ui-data-table>
  `,
})
class Host {
  readonly rows = signal(ITEMS);
  readonly columns = COLUMNS;
  readonly keyOf = ({ id }: Item) => id;
  readonly selected = signal<ReadonlySet<RowKey>>(new Set());
}

describe('DataTable', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    return {
      host: fixture.componentInstance,
      root,
      names: () => [...root.querySelectorAll('tbody b')].map((cell) => cell.textContent),
      click: async (selector: string) => {
        root.querySelector<HTMLElement>(selector)?.click();
        await fixture.whenStable();
      },
      settle: () => fixture.whenStable(),
    };
  }

  it('goes through the pages, and back when rows are removed', async () => {
    const { host, root, names, click, settle } = await setup();
    expect(names()).toEqual(['item 10!', 'Item 2!']);

    await click('[aria-label="Next page"]');
    expect(names()).toEqual(['item 1!']);
    await click('[aria-label="Next page"]');
    expect(names()).toEqual(['item 1!']);

    host.rows.set(ITEMS.slice(0, 1));
    await settle();
    expect(names()).toEqual(['item 10!']);

    host.rows.set([]);
    await settle();
    expect(root.textContent).toContain('No items');
  });

  it('sorts up, down and back again', async () => {
    const { root, names, click } = await setup();
    const header = () => root.querySelector('th[aria-sort]')?.getAttribute('aria-sort');
    await click('th button:not([role=checkbox])');
    expect(names()).toEqual(['item 1!', 'Item 2!']);
    expect(header()).toBe('ascending');
    await click('th button:not([role=checkbox])');
    expect(header()).toBe('descending');
    await click('th button:not([role=checkbox])');
    expect(header()).toBeUndefined();
  });

  it('selects one row, or all of them', async () => {
    const { host, click } = await setup();
    await click('[role=checkbox][aria-label="Select item 10"]');
    expect([...host.selected()]).toEqual([1]);
    await click('[role=checkbox][aria-label="Select all rows"]');
    expect([...host.selected()]).toEqual([1, 2, 3]);
    await click('[role=checkbox][aria-label="Select all rows"]');
    expect(host.selected().size).toBe(0);
  });
});
