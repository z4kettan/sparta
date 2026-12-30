import { Component, computed, input } from '@angular/core';

export interface Testimonial {
  readonly quote: string;
  readonly name: string;
  /** Who they are, such as what they bought. */
  readonly role: string;
}

/** What customers say. The first quote is the largest. Use real quotes, with permission. */
@Component({
  selector: 'ui-testimonials',
  host: { class: 'block' },
  template: `
    <div class="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
      @if (first(); as item) {
        <figure class="flex flex-col gap-6">
          <blockquote
            class="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl"
          >
            “{{ item.quote }}”
          </blockquote>
          <figcaption>
            <span class="block font-medium">{{ item.name }}</span>
            <span class="text-muted-foreground">{{ item.role }}</span>
          </figcaption>
        </figure>
      }
      <div class="flex flex-col gap-10">
        @for (item of others(); track item.name) {
          <figure class="flex flex-col gap-3">
            <blockquote class="text-lg">“{{ item.quote }}”</blockquote>
            <figcaption class="text-sm">
              <span class="block font-medium">{{ item.name }}</span>
              <span class="text-muted-foreground">{{ item.role }}</span>
            </figcaption>
          </figure>
        }
      </div>
    </div>
  `,
})
export class Testimonials {
  readonly quotes = input.required<readonly Testimonial[]>();

  protected readonly first = computed(() => this.quotes().at(0));
  protected readonly others = computed(() => this.quotes().slice(1));
}
