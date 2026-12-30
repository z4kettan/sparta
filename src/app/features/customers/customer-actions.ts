import { Component, inject, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil, lucideTrash2 } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { CustomerEditor } from './customer-editor';
import type { Customer } from './customers.data';

/** The menu at the end of a customer's row. Asks for confirmation before `remove` fires. */
@Component({
  selector: 'app-customer-actions',
  imports: [HlmButton, HlmDropdownMenuImports, NgIcon],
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
          (triggered)="askToRemove(trigger)"
        >
          <ng-icon name="lucideTrash2" />
          Delete
        </button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class CustomerActions {
  private readonly editor = inject(CustomerEditor);

  readonly customer = input.required<Customer>();

  /** Emits the menu button, so focus can return to it after editing. */
  readonly edit = output<HTMLElement>();
  readonly remove = output();

  protected async askToRemove(trigger: HTMLElement): Promise<void> {
    if (await this.editor.confirmRemove(this.customer(), trigger)) this.remove.emit();
  }
}
