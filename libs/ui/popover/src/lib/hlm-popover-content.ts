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

    classes(
      () =>
        'bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 gap-2.5 rounded-lg p-2.5 text-sm shadow-md ring-1 duration-100 relative flex w-72 flex-col outline-none',
    );
  }
}
