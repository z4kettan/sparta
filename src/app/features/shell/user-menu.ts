import { Component, computed, inject, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLogOut } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { Auth } from '../../core/auth';

@Component({
  selector: 'app-user-menu',
  imports: [HlmAvatarImports, HlmButton, HlmDropdownMenuImports, NgIcon],
  providers: [provideIcons({ lucideLogOut })],
  template: `
    <button
      hlmBtn
      variant="ghost"
      size="icon-lg"
      class="rounded-full"
      align="end"
      aria-label="Account menu"
      [hlmDropdownMenuTrigger]="menu"
    >
      <hlm-avatar>
        <span hlmAvatarFallback>{{ initial() }}</span>
      </hlm-avatar>
    </button>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-56">
        <hlm-dropdown-menu-label class="truncate">{{ auth.email() }}</hlm-dropdown-menu-label>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem class="w-full" (triggered)="logOut.emit()">
          <ng-icon name="lucideLogOut" />
          Log out
        </button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class UserMenu {
  protected readonly auth = inject(Auth);
  readonly logOut = output();

  protected readonly initial = computed(() => this.auth.email()?.charAt(0).toUpperCase() ?? '');
}
