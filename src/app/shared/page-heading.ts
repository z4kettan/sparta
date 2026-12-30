import { afterNextRender, Directive, ElementRef, inject } from '@angular/core';

/** Moves focus to the page's heading on arrival, so screen readers announce the new page. */
@Directive({
  selector: 'h1[appPageHeading]',
  host: { tabindex: '-1', class: 'text-2xl font-semibold tracking-tight outline-none' },
})
export class PageHeading {
  constructor() {
    const heading = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => heading.focus({ preventScroll: true }));
  }
}
