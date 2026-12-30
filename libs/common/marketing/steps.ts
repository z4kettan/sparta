import { Component, input } from '@angular/core';

export interface Step {
  readonly title: string;
  readonly text: string;
}

/** What happens, in order. */
@Component({
  selector: 'ui-steps',
  host: { class: 'block' },
  template: `
    <ol class="divide-y border-t">
      @for (step of steps(); track step.title) {
        <li class="grid gap-2 py-8 md:grid-cols-2 md:gap-12">
          <h3 class="text-2xl font-bold tracking-tight">{{ step.title }}</h3>
          <p class="text-muted-foreground max-w-[55ch] text-lg">{{ step.text }}</p>
        </li>
      }
    </ol>
  `,
})
export class Steps {
  readonly steps = input.required<readonly Step[]>();
}
