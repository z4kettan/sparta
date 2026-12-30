import { computed, Component, Directive, input, model } from '@angular/core';
import { HlmDialogFooter, HlmDialogImports } from '@spartan-ng/helm/dialog';

const WIDTHS = { sm: 'sm:max-w-sm', md: 'sm:max-w-lg', lg: 'sm:max-w-3xl' };

/** The row of buttons at the bottom of a `ui-modal`. */
@Directive({ selector: '[uiModalFooter]', hostDirectives: [HlmDialogFooter] })
export class ModalFooter {}

/**
 * A window on top of the page. Put anything inside.
 *
 *     <ui-modal title="Share" [(open)]="sharing">
 *       <p>…</p>
 *       <div uiModalFooter><button hlmBtn (click)="sharing.set(false)">Done</button></div>
 *     </ui-modal>
 */
@Component({
  selector: 'ui-modal',
  imports: [HlmDialogImports],
  // The window itself is drawn elsewhere, so this element should take up no space.
  host: { class: 'hidden', '[attr.title]': 'null' },
  template: `
    <hlm-dialog
      [state]="open() ? 'open' : 'closed'"
      [closeOnOutsidePointerEvents]="closeOnOutsideClick()"
      (stateChanged)="open.set($event === 'open')"
    >
      <hlm-dialog-content *hlmDialogPortal="let ctx" [class]="width()">
        <hlm-dialog-header>
          <h2 hlmDialogTitle>{{ title() }}</h2>
          @if (description(); as description) {
            <p hlmDialogDescription>{{ description }}</p>
          }
        </hlm-dialog-header>
        <ng-content />
        <ng-content select="[uiModalFooter]" />
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class Modal {
  readonly open = model(false);
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly size = input<keyof typeof WIDTHS>('sm');
  /** Turn off for forms, so a stray click doesn't lose what was typed. */
  readonly closeOnOutsideClick = input(true);

  protected readonly width = computed(() => WIDTHS[this.size()]);
}
