import { Clipboard } from '@angular/cdk/clipboard';
import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideCopy } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTooltip } from '@spartan-ng/helm/tooltip';

/** Copies text, then shows a check mark for two seconds. */
@Component({
  selector: 'app-copy-button',
  imports: [HlmButton, HlmTooltip, NgIcon],
  providers: [provideIcons({ lucideCheck, lucideCopy })],
  template: `
    <button
      hlmBtn
      type="button"
      variant="ghost"
      size="icon-sm"
      [attr.aria-label]="label()"
      [hlmTooltip]="label()"
      (click)="copy()"
    >
      @if (copied()) {
        <ng-icon name="lucideCheck" animate.enter="motion-pop" />
      } @else {
        <ng-icon name="lucideCopy" />
      }
    </button>
    <span class="sr-only" role="status">{{ copied() ? copiedLabel() : '' }}</span>
  `,
})
export class CopyButton {
  private readonly clipboard = inject(Clipboard);
  private timer?: ReturnType<typeof setTimeout>;

  readonly text = input.required<string>();
  readonly label = input.required<string>();
  /** Read aloud by screen readers after copying. */
  readonly copiedLabel = input.required<string>();

  protected readonly copied = signal(false);

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected copy(): void {
    if (!this.clipboard.copy(this.text())) return;
    this.copied.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.copied.set(false), 2000);
  }
}
