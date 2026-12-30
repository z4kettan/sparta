import { afterRenderEffect, Directive, ElementRef, inject, input } from '@angular/core';
import { BrnOverlayRef } from '@spartan-ng/brain/overlay';
import { classes } from '@spartan-ng/helm/utils';

@Directive({
  selector: '[hlmPopoverContent],hlm-popover-content',
  exportAs: 'hlmPopoverContent',
  host: {
    'data-slot': 'popover-content',
    '[attr.data-state]': 'state()',
  },
})
export class HlmPopoverContent {
  private readonly _overlayRef = inject(BrnOverlayRef);
  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  public state = this._overlayRef.state;

  /** Names the popover for screen readers. It goes on the wrapper that has the dialog role. */
  public readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });

  constructor() {
    afterRenderEffect(() => {
      const label = this.ariaLabel();
      const dialog = this._host.closest('[role="dialog"]');
      if (label) dialog?.setAttribute('aria-label', label);
      else dialog?.removeAttribute('aria-label');
    });

    classes(() => 'spartan-popover-content relative flex w-72 flex-col outline-none');
  }
}
