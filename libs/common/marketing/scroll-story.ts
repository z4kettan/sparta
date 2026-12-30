import { NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  DOCUMENT,
  type ElementRef,
  inject,
  input,
  viewChildren,
} from '@angular/core';

export interface StoryPart {
  readonly title: string;
  readonly text: string;
  /** A square picture. */
  readonly image: string;
  readonly alt: string;
}

/**
 * Text that scrolls past a picture that stays put. Each part wipes in its own picture, so the
 * reader always sees what the text is about.
 *
 * On small screens, and for people who prefer less motion, each picture sits above its text.
 * GSAP is only downloaded when it is needed.
 */
@Component({
  selector: 'ui-scroll-story',
  imports: [NgOptimizedImage],
  host: { class: 'block' },
  template: `
    <div class="lg:motion-safe:grid lg:motion-safe:grid-cols-2 lg:motion-safe:gap-16">
      <ol
        class="grid gap-12 md:grid-cols-2 lg:motion-safe:flex lg:motion-safe:flex-col lg:motion-safe:gap-0"
      >
        @for (part of parts(); track part.title) {
          <li
            #text
            class="flex flex-col gap-3 lg:motion-safe:min-h-[70vh] lg:motion-safe:justify-center"
          >
            <img
              class="mb-3 aspect-square w-full rounded-xl object-cover lg:motion-safe:hidden"
              width="1100"
              height="1100"
              [ngSrc]="part.image"
              [alt]="part.alt"
            />
            <h3 class="text-2xl font-bold tracking-tight sm:text-3xl">{{ part.title }}</h3>
            <p class="text-muted-foreground max-w-[45ch] text-lg">{{ part.text }}</p>
          </li>
        }
      </ol>
      <div class="hidden lg:motion-safe:block">
        <div
          class="sticky top-[max(5rem,calc(50vh-18rem))] aspect-square max-h-[36rem] w-full overflow-hidden rounded-xl"
        >
          @for (part of parts(); track part.title; let first = $first) {
            <img
              #picture
              class="absolute inset-0 size-full object-cover"
              width="1100"
              height="1100"
              [style.clip-path]="first ? null : 'inset(100% 0% 0% 0%)'"
              [ngSrc]="part.image"
              [alt]="part.alt"
            />
          }
        </div>
      </div>
    </div>
  `,
})
export class ScrollStory {
  readonly parts = input.required<readonly StoryPart[]>();

  private readonly texts = viewChildren<ElementRef<HTMLElement>>('text');
  private readonly pictures = viewChildren<ElementRef<HTMLElement>>('picture');

  constructor() {
    const window = inject(DOCUMENT).defaultView;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // The same condition as `lg:motion-safe:` in the template.
      const query = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)';
      const media = window!.matchMedia(query);
      const start = async () => {
        if (!media.matches) return;
        media.removeEventListener('change', start);
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (destroyRef.destroyed) return;

        gsap.registerPlugin(ScrollTrigger);
        const animations = gsap.matchMedia();
        animations.add(query, () => {
          this.pictures()
            .slice(1)
            .forEach((picture, index) => {
              gsap.to(picture.nativeElement, {
                clipPath: 'inset(0% 0% 0% 0%)',
                ease: 'none',
                scrollTrigger: {
                  trigger: this.texts()[index + 1].nativeElement,
                  start: 'top 75%',
                  end: 'top 30%',
                  scrub: true,
                },
              });
            });
        });
        destroyRef.onDestroy(() => animations.revert());
      };
      media.addEventListener('change', start);
      destroyRef.onDestroy(() => media.removeEventListener('change', start));
      void start();
    });
  }
}
