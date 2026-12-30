import { Component, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil, lucideTrash2 } from '@ng-icons/lucide';
import { HlmAlertDialogImports } from '@spartan-ng/helm/alert-dialog';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { Customer } from './customers.data';

/** The menu at the end of a customer's row. Asks for confirmation before `remove` fires. */
@Component({
  selector: 'app-customer-actions',
  imports: [HlmAlertDialogImports, HlmButton, HlmDropdownMenuImports, NgIcon],
  providers: [provideIcons({ lucideEllipsis, lucidePencil, lucideTrash2 })],
  template: `
    <button
      #trigger
      hlmBtn
      variant="ghost"
      size="icon-sm"
      align="end"
      [attr.aria-label]="'Actions for ' + customer().name"
      [hlmDropdownMenuTrigger]="menu"
    >
      <ng-icon name="lucideEllipsis" />
    </button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem class="w-full" (triggered)="edit.emit(trigger)">
          <ng-icon name="lucidePencil" />
          Edit
        </button>
        <button
          hlmDropdownMenuItem
          variant="destructive"
          class="w-full"
          (triggered)="confirm.open()"
        >
          <ng-icon name="lucideTrash2" />
          Delete
        </button>
      </hlm-dropdown-menu>
    </ng-template>

    <hlm-alert-dialog
      #confirm="hlmAlertDialog"
      [restoreFocus]="trigger"
      (closed)="onClosed($event)"
    >
      <hlm-alert-dialog-content *hlmAlertDialogPortal="let ctx">
        <hlm-alert-dialog-header>
          <h2 hlmAlertDialogTitle>Delete {{ customer().name }}?</h2>
          <p hlmAlertDialogDescription>This can’t be undone.</p>
        </hlm-alert-dialog-header>
        <hlm-alert-dialog-footer>
          <button hlmAlertDialogCancel>Cancel</button>
          <button hlmAlertDialogAction variant="destructive" (click)="confirm.close(true)">
            Delete
          </button>
        </hlm-alert-dialog-footer>
      </hlm-alert-dialog-content>
    </hlm-alert-dialog>
  `,
})
export class CustomerActions {
  readonly customer = input.required<Customer>();

  /** Emits the menu button, so focus can return to it after editing. */
  readonly edit = output<HTMLElement>();
  readonly remove = output();

  protected onClosed(confirmed: unknown): void {
    if (confirmed === true) this.remove.emit();
  }
}
