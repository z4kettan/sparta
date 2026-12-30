import { Component, inject, Service } from '@angular/core';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDialogImports, HlmDialogService } from '@spartan-ng/helm/dialog';
import { firstValueFrom, map } from 'rxjs';

export interface ConfirmOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Makes the confirm button red. */
  destructive?: boolean;
}

@Component({
  selector: 'ui-confirm-dialog',
  imports: [HlmButton, HlmDialogImports],
  host: { class: 'contents' },
  template: `
    <hlm-dialog-header>
      <h2 hlmDialogTitle>{{ options.title }}</h2>
      @if (options.message) {
        <p hlmDialogDescription>{{ options.message }}</p>
      }
    </hlm-dialog-header>
    <hlm-dialog-footer>
      <button hlmBtn type="button" variant="outline" hlmDialogClose>
        {{ options.cancelLabel ?? 'Cancel' }}
      </button>
      <button
        hlmBtn
        type="button"
        [variant]="options.destructive ? 'destructive' : 'default'"
        (click)="dialog.close(true)"
      >
        {{ options.confirmLabel ?? 'Continue' }}
      </button>
    </hlm-dialog-footer>
  `,
})
export class ConfirmDialog {
  protected readonly options = injectBrnDialogContext<ConfirmOptions>();
  protected readonly dialog = inject<BrnDialogRef<boolean>>(BrnDialogRef);
}

/**
 * Asks the user before doing something.
 *
 *     if (await this.confirm.ask({ title: 'Delete this?', destructive: true })) { … }
 */
@Service()
export class Confirm {
  private readonly dialogs = inject(HlmDialogService);

  /** True if the user confirmed. Focus returns to `restoreFocus`, or where it was before. */
  ask(options: ConfirmOptions, restoreFocus: HTMLElement | true = true): Promise<boolean> {
    const dialog = this.dialogs.open<boolean, ConfirmOptions>(ConfirmDialog, {
      context: options,
      role: 'alertdialog',
      showCloseButton: false,
      closeOnOutsidePointerEvents: false,
      restoreFocus,
    });
    return firstValueFrom(dialog.closed$.pipe(map((result) => result === true)));
  }
}
