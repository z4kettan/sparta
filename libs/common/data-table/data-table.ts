import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  inject,
  input,
  LOCALE_ID,
  model,
  numberAttribute,
  signal,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowDown,
  lucideArrowUp,
  lucideArrowUpDown,
  lucideChevronLeft,
  lucideChevronRight,
} from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCheckbox } from '@spartan-ng/helm/checkbox';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { sortRows, type TableColumn, type TableSort } from './sort-rows';
import { TableCell } from './table-cell';

export type RowKey = string | number;

/**
 * A table with sorting, pages and optional checkboxes.
 *
 *     <ui-data-table label="People" [rows]="people()" [columns]="columns" [rowKey]="keyOf">
 *       <strong *uiCell="'name'; of: people(); let person">{{ person.name }}</strong>
 *       <p uiTableEmpty>No people yet.</p>
 *     </ui-data-table>
 */
@Component({
  selector: 'ui-data-table',
  imports: [HlmButton, HlmCheckbox, HlmTableImports, NgIcon, NgTemplateOutlet],
  providers: [
    provideIcons({
      lucideArrowDown,
      lucideArrowUp,
      lucideArrowUpDown,
      lucideChevronLeft,
      lucideChevronRight,
    }),
  ],
  host: { class: 'block' },
  templateUrl: './data-table.html',
})
export class DataTable<T> {
  private readonly locale = inject(LOCALE_ID);

  /** Names the table for screen readers. */
  readonly label = input.required<string>();
  readonly rows = input.required<readonly T[]>();
  readonly columns = input.required<readonly TableColumn<T>[]>();
  /** Returns something unique for each row, such as its id. */
  readonly rowKey = input.required<(row: T) => RowKey>();
  readonly pageSize = input(10, { transform: numberAttribute });
  readonly sort = model<TableSort | null>(null);

  /** Adds a checkbox to every row. */
  readonly selectable = input(false, { transform: booleanAttribute });
  /** The keys of the checked rows. */
  readonly selected = model<ReadonlySet<RowKey>>(new Set());
  /** Names a row's checkbox. Uses the first column unless you set it. */
  readonly rowLabel = input((row: T) => `${this.columns()[0].value?.(row) ?? 'row'}`);
  /** The key of a new row, which lights up for a moment when it appears. */
  readonly highlightedKey = input<RowKey>();

  private readonly cells = contentChildren(TableCell);
  protected readonly templates = computed(
    () => new Map(this.cells().map((cell) => [cell.uiCell(), cell.template])),
  );

  private readonly requestedPage = signal(1);
  protected readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.rows().length / this.pageSize())),
  );
  /** Filtering can leave fewer pages than before, so this never goes past the last one. */
  protected readonly page = computed(() => Math.min(this.requestedPage(), this.pageCount()));
  protected readonly firstRow = computed(() => (this.page() - 1) * this.pageSize());

  private readonly sortedRows = computed(() =>
    sortRows(this.rows(), this.columns(), this.sort(), this.locale),
  );
  protected readonly visibleRows = computed(() =>
    this.sortedRows().slice(this.firstRow(), this.firstRow() + this.pageSize()),
  );

  private readonly selectedCount = computed(
    () => this.rows().filter((row) => this.selected().has(this.rowKey()(row))).length,
  );
  protected readonly allSelected = computed(() => this.selectedCount() === this.rows().length);
  protected readonly someSelected = computed(() => this.selectedCount() > 0 && !this.allSelected());

  protected goTo(page: number): void {
    if (page >= 1 && page <= this.pageCount()) this.requestedPage.set(page);
  }

  /** Ascending, then descending, then back to the original order. */
  protected toggleSort({ id }: TableColumn<T>): void {
    const sort = this.sort();
    if (sort?.column !== id) this.sort.set({ column: id, direction: 'asc' });
    else this.sort.set(sort.direction === 'asc' ? { column: id, direction: 'desc' } : null);
    this.requestedPage.set(1);
  }

  protected ariaSort({ id }: TableColumn<T>): 'ascending' | 'descending' | null {
    const sort = this.sort();
    if (sort?.column !== id) return null;
    return sort.direction === 'asc' ? 'ascending' : 'descending';
  }

  protected sortIcon(column: TableColumn<T>): string {
    const order = this.ariaSort(column);
    if (!order) return 'lucideArrowUpDown';
    return order === 'ascending' ? 'lucideArrowUp' : 'lucideArrowDown';
  }

  protected select(key: RowKey, checked: boolean): void {
    this.selected.update((keys) => {
      const next = new Set(keys);
      if (checked) next.add(key);
      else next.delete(key);
      return next;
    });
  }

  /** Changes every row in the table, including those on other pages. */
  protected selectAll(checked: boolean): void {
    this.selected.set(new Set(checked ? this.rows().map(this.rowKey()) : []));
  }
}
