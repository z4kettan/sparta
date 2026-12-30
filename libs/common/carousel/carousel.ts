import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  Directive,
  inject,
  input,
  TemplateRef,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowLeft, lucideArrowRight } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';

/** Marks one slide of a `ui-carousel`. */
@Directive({ selector: 'ng-template[uiSlide]' })
export class Slide {
  readonly template = inject<TemplateRef<void>>(TemplateRef);
}

/**
 * Slides that move sideways by dragging, with the arrow buttons or with the arrow keys.
 *
 *     <ui-carousel label="Photos">
 *       @for (photo of photos; track photo.id) {
 *         <img *uiSlide [ngSrc]="photo.src" [alt]="photo.alt" … />
 *       }
 *     </ui-carousel>
 *
 * To show several slides at once, set their width: `slideClass="sm:basis-1/2 lg:basis-1/3"`.
 */
@Component({
  selector: 'ui-carousel',
  imports: [HlmButton, HlmCarouselImports, NgIcon, NgTemplateOutlet],
  providers: [provideIcons({ lucideArrowLeft, lucideArrowRight })],
  host: { class: 'block' },
  template: `
    <hlm-carousel
      #carousel
      class="flex flex-col gap-3"
      [attr.aria-label]="label()"
      [options]="options()"
    >
      <hlm-carousel-content>
        @for (slide of slides(); track slide) {
          <hlm-carousel-item
            [class]="slideClass()"
            [attr.aria-label]="$index + 1 + ' of ' + slides().length"
          >
            <ng-container [ngTemplateOutlet]="slide.template" />
          </hlm-carousel-item>
        }
      </hlm-carousel-content>
      <!-- aria-disabled keeps focus on the button at the first and last slide. -->
      <div class="flex items-center justify-end gap-2">
        <hlm-carousel-slide-display class="me-auto" />
        <button
          hlmBtn
          type="button"
          variant="outline"
          size="icon"
          class="aria-disabled:opacity-50"
          aria-label="Previous slide"
          [attr.aria-disabled]="!carousel.canScrollPrev()"
          (click)="carousel.scrollPrev()"
        >
          <ng-icon name="lucideArrowLeft" class="rtl:rotate-180" />
        </button>
        <button
          hlmBtn
          type="button"
          variant="outline"
          size="icon"
          class="aria-disabled:opacity-50"
          aria-label="Next slide"
          [attr.aria-disabled]="!carousel.canScrollNext()"
          (click)="carousel.scrollNext()"
        >
          <ng-icon name="lucideArrowRight" class="rtl:rotate-180" />
        </button>
      </div>
    </hlm-carousel>
  `,
})
export class Carousel {
  /** Names the carousel for screen readers. */
  readonly label = input.required<string>();
  /** Classes for every slide. */
  readonly slideClass = input('');
  /** Goes back to the first slide after the last one. */
  readonly loop = input(false, { transform: booleanAttribute });

  protected readonly slides = contentChildren(Slide);
  protected readonly options = computed(() => ({ loop: this.loop(), align: 'start' as const }));
}
