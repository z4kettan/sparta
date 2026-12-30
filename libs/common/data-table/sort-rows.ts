export interface TableColumn<T> {
  id: string;
  label: string;
  /** What to show and sort by. Leave out for a column that only has a `uiCell` template. */
  value?: (row: T) => string | number | null;
  sortable?: boolean;
  align?: 'start' | 'end';
  /** Keeps the label for screen readers only, for example above a column of buttons. */
  hideLabel?: boolean;
  /** Extra classes for the column's cells. */
  class?: string;
}

export interface TableSort {
  column: string;
  direction: 'asc' | 'desc';
}

/** A sorted copy of the rows. Numbers sort by size, text by the language, and blanks go last. */
export function sortRows<T>(
  rows: readonly T[],
  columns: readonly TableColumn<T>[],
  sort: TableSort | null,
  locale: string,
): readonly T[] {
  const value = sort && columns.find(({ id }) => id === sort.column)?.value;
  if (!value) return rows;

  const text = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' });
  const sign = sort.direction === 'asc' ? 1 : -1;
  const isBlank = (cell: string | number | null) => cell === null || cell === '';

  return [...rows].sort((rowA, rowB) => {
    const a = value(rowA);
    const b = value(rowB);
    if (isBlank(a) || isBlank(b)) return Number(isBlank(a)) - Number(isBlank(b));
    if (typeof a === 'number' && typeof b === 'number') return sign * (a - b);
    return sign * text.compare(`${a}`, `${b}`);
  });
}
