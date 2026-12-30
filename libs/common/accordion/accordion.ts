import { Component, input } from '@angular/core';
import { HlmAccordion, HlmAccordionImports, HlmAccordionItem } from '@spartan-ng/helm/accordion';

/**
 * Sections that open and close. Only one is open at a time, unless `type="multiple"`.
 *
 *     <ui-accordion>
 *       <ui-accordion-item title="Delivery">…</ui-accordion-item>
 *     </ui-accordion>
 */
@Component({
  selector: 'ui-accordion',
  // Passes on the `type` input.
  hostDirectives: [HlmAccordion],
  template: '<ng-content />',
})
export class Accordion {}

@Component({
  selector: 'ui-accordion-item',
  imports: [HlmAccordionImports],
  // Passes on `isOpened`, `disabled` and `openedChange`.
  hostDirectives: [HlmAccordionItem],
  host: { '[attr.title]': 'null' },
  template: `
    <hlm-accordion-trigger>{{ title() }}</hlm-accordion-trigger>
    <hlm-accordion-content><ng-content /></hlm-accordion-content>
  `,
})
export class AccordionItem {
  readonly title = input.required<string>();
}
