import { Directive, inject, input, TemplateRef } from '@angular/core';

interface CellContext<T> {
  $implicit: T;
}

/**
 * Draws a column of a `ui-data-table` yourself. `of` is only used to know the type of the row.
 *
 *     <a *uiCell="'name'; of: people(); let person" [href]="person.url">{{ person.name }}</a>
 */
@Directive({ selector: 'ng-template[uiCell]' })
export class TableCell<T> {
  /** The id of the column. */
  readonly uiCell = input.required<string>();
  readonly uiCellOf = input<readonly T[]>();

  readonly template = inject<TemplateRef<CellContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    _cell: TableCell<T>,
    context: unknown,
  ): context is CellContext<T> {
    return true;
  }
}
