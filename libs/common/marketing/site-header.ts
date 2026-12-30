import { Component, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMenu, lucideX } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import type { SiteLink } from './link';

/**
 * The bar at the top of a public page. Its links fold into a menu on small screens.
 * Whatever is put inside it, such as a button, goes at the end of the bar.
 *
 *     <ui-site-header name="Relay" home="/phones" [links]="links">
 *       <a hlmBtn href="/phones#sell">Sell a phone</a>
 *     </ui-site-header>
 */
@Component({
  selector: 'ui-site-header',
  imports: [HlmButton, NgIcon],
  providers: [provideIcons({ lucideMenu, lucideX })],
  host: {
    class: 'bg-background/95 sticky top-0 z-40 block border-b backdrop-blur-sm',
    '(keydown.escape)': 'open.set(false)',
  },
  template: `
    <header>
      <div class="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6">
        <a class="text-xl font-extrabold tracking-tight" [href]="home()">{{ name() }}</a>
        <nav class="hidden gap-6 md:flex" aria-label="Main">
          @for (link of links(); track link.href) {
            <a class="text-sm font-medium underline-offset-4 hover:underline" [href]="link.href">
              {{ link.label }}
            </a>
          }
        </nav>
        <div class="ms-auto flex items-center gap-2">
          <ng-content />
          <button
            hlmBtn
            type="button"
            variant="ghost"
            size="icon-lg"
            class="md:hidden"
            aria-label="Menu"
            aria-controls="site-menu"
            [attr.aria-expanded]="open()"
            (click)="open.set(!open())"
          >
            <ng-icon [name]="open() ? 'lucideX' : 'lucideMenu'" />
          </button>
        </div>
      </div>
      <nav
        id="site-menu"
        class="bg-background absolute inset-x-0 top-full border-y px-4 py-2 md:hidden"
        aria-label="Menu"
        [hidden]="!open()"
      >
        @for (link of links(); track link.href) {
          <a class="block py-3 font-medium" [href]="link.href" (click)="open.set(false)">
            {{ link.label }}
          </a>
        }
      </nav>
    </header>
  `,
})
export class SiteHeader {
  readonly name = input.required<string>();
  readonly home = input('/');
  readonly links = input<readonly SiteLink[]>([]);

  protected readonly open = signal(false);
}
