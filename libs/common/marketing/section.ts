import { Component, input } from '@angular/core';

/** One part of a page, with a heading. Links can jump to it by its `anchor`. */
@Component({
  selector: 'ui-section',
  host: { class: 'block' },
  template: `
    <section
      class="mx-auto flex max-w-7xl scroll-mt-16 flex-col gap-10 px-4 py-16 sm:px-6 lg:py-24"
      [id]="anchor()"
      [attr.aria-labelledby]="anchor() + '-title'"
    >
      <div class="flex max-w-2xl flex-col gap-3">
        <h2
          class="text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl"
          [id]="anchor() + '-title'"
        >
          {{ title() }}
        </h2>
        @if (text()) {
          <p class="text-muted-foreground text-lg text-pretty">{{ text() }}</p>
        }
      </div>
      <ng-content />
    </section>
  `,
})
export class Section {
  readonly anchor = input.required<string>();
  readonly title = input.required<string>();
  readonly text = input('');
}
