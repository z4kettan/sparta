import { Component, input } from '@angular/core';

/**
 * The first thing on a page: one promise, one or two buttons and a picture.
 *
 *     <ui-hero title="…" text="…">
 *       <a hlmBtn href="…">Browse phones</a>
 *       <img uiHeroMedia … />
 *     </ui-hero>
 */
@Component({
  selector: 'ui-hero',
  host: { class: 'block' },
  template: `
    <section
      class="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12 lg:py-14"
    >
      <div class="flex flex-col items-start gap-6">
        <h1 class="text-5xl leading-none font-extrabold tracking-tight text-balance xl:text-6xl">
          {{ title() }}
        </h1>
        <p class="text-muted-foreground max-w-[45ch] text-lg text-pretty">{{ text() }}</p>
        <div class="flex flex-wrap gap-3"><ng-content /></div>
      </div>
      <ng-content select="[uiHeroMedia]" />
    </section>
  `,
})
export class Hero {
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
