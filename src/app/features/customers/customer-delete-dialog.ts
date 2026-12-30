import { Component, input, output, viewChild } from '@angular/core';
import { HlmAlertDialog, HlmAlertDialogImports } from '@spartan-ng/helm/alert-dialog';

/** Asks before deleting a customer. Open it with `open()`. */
@Component({
  selector: 'app-customer-delete-dialog',
  imports: [HlmAlertDialogImports],
  // The dialog itself is drawn elsewhere, so this element should take up no space.
  host: { class: 'hidden' },
  template: `
    <hlm-alert-dialog [restoreFocus]="trigger()" (closed)="onClosed($event)">
      <hlm-alert-dialog-content *hlmAlertDialogPortal="let ctx">
        <hlm-alert-dialog-header>
          <h2 hlmAlertDialogTitle>Delete {{ name() }}?</h2>
          <p hlmAlertDialogDescription>
            Their notes, tasks and activity are deleted too. This can’t be undone.
          </p>
        </hlm-alert-dialog-header>
        <hlm-alert-dialog-footer>
          <button hlmAlertDialogCancel>Cancel</button>
          <button hlmAlertDialogAction variant="destructive" (click)="dialog().close(true)">
            Delete
          </button>
        </hlm-alert-dialog-footer>
      </hlm-alert-dialog-content>
    </hlm-alert-dialog>
  `,
})
export class CustomerDeleteDialog {
  readonly name = input.required<string>();
  /** Gets focus back when the dialog closes. */
  readonly trigger = input.required<HTMLElement>();
  readonly confirmed = output();

  protected readonly dialog = viewChild.required(HlmAlertDialog);

  open(): void {
    this.dialog().open();
  }

  protected onClosed(result: unknown): void {
    if (result === true) this.confirmed.emit();
  }
}
