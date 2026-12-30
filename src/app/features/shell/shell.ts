import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideBlocks,
  lucideLayoutDashboard,
  lucideListTodo,
  lucideLogOut,
  lucideMoon,
  lucideSettings,
  lucideUsers,
} from '@ng-icons/lucide';
import { HlmSidebarImports, provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';
import { HlmToaster } from '@spartan-ng/helm/sonner';
import { HlmSwitch } from '@spartan-ng/helm/switch';
import { Theme } from '@theme';
import { Auth } from '../../core/auth';
import { Emblem } from '../../shared/emblem';
import { TaskStore } from '../tasks/task-store';
import { UserMenu } from './user-menu';

/** The frame around every signed-in page: sidebar, top bar and theme switch. */
@Component({
  selector: 'app-shell',
  imports: [
    Emblem,
    HlmSidebarImports,
    HlmSwitch,
    HlmToaster,
    NgIcon,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    UserMenu,
  ],
  providers: [
    provideIcons({
      lucideBlocks,
      lucideLayoutDashboard,
      lucideListTodo,
      lucideLogOut,
      lucideMoon,
      lucideSettings,
      lucideUsers,
    }),
    provideHlmSidebarConfig({ closeMobileSidebarOnMenuButtonClick: true }),
  ],
  templateUrl: './shell.html',
})
export class Shell {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  protected readonly theme = inject(Theme);
  private readonly dueTasks = inject(TaskStore).dueCount;
  protected readonly pages = [
    { path: '/dashboard', label: 'Overview', icon: 'lucideLayoutDashboard' },
    { path: '/customers', label: 'Customers', icon: 'lucideUsers' },
    { path: '/tasks', label: 'Tasks', icon: 'lucideListTodo', due: this.dueTasks },
    { path: '/components', label: 'Components', icon: 'lucideBlocks' },
    { path: '/settings', label: 'Settings', icon: 'lucideSettings' },
  ];

  protected logOut(): void {
    this.auth.signOut();
    void this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
