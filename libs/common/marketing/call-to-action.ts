import { Component, input } from '@angular/core';

/** A last push, in the main colour. Put the button inside it, and a picture with `uiCtaMedia`. */
@Component({
  selector: 'ui-call-to-action',
  host: { class: 'block' },
  template: `
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div
        class="bg-primary text-primary-foreground grid overflow-hidden rounded-xl lg:grid-cols-[1.3fr_1fr]"
      >
        <div class="flex flex-col items-start justify-center gap-6 p-8 sm:p-12 lg:p-16">
          <h2 class="text-4xl leading-none font-extrabold tracking-tight text-balance sm:text-6xl">
            {{ title() }}
          </h2>
          <p class="max-w-[45ch] text-lg text-pretty">{{ text() }}</p>
          <ng-content />
        </div>
        <ng-content select="[uiCtaMedia]" />
      </div>
    </section>
  `,
})
export class CallToAction {
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
