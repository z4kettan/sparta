import { Component, input } from '@angular/core';
import type { SiteLink } from './link';

/** The end of a public page. Small print goes inside it. */
@Component({
  selector: 'ui-site-footer',
  host: { class: 'block border-t' },
  template: `
    <footer class="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6">
      <div class="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
        <span class="text-xl font-extrabold tracking-tight">{{ name() }}</span>
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-6 gap-y-2">
            @for (link of links(); track link.href) {
              <li>
                <a class="text-sm underline-offset-4 hover:underline" [href]="link.href">
                  {{ link.label }}
                </a>
              </li>
            }
          </ul>
        </nav>
      </div>
      <div class="text-muted-foreground flex flex-col gap-2 text-sm"><ng-content /></div>
    </footer>
  `,
})
export class SiteFooter {
  readonly name = input.required<string>();
  readonly links = input<readonly SiteLink[]>([]);
}
