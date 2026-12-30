import { Component, inject, signal } from '@angular/core';
import { Accordion, AccordionItem } from '@common/accordion';
import { Carousel, Slide } from '@common/carousel';
import { Confirm, Modal, ModalFooter } from '@common/modal';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { PageHeading } from '../../shared/page-heading';
import { ShowcaseForm } from './showcase-form';
import { ShowcaseTable } from './showcase-table';

/** Shows every component in `libs/common`, as a working example of each. */
@Component({
  selector: 'app-showcase',
  imports: [
    Accordion,
    AccordionItem,
    Carousel,
    HlmButton,
    HlmCardImports,
    Modal,
    ModalFooter,
    PageHeading,
    ShowcaseForm,
    ShowcaseTable,
    Slide,
  ],
  host: { class: 'contents' },
  templateUrl: './showcase.html',
})
export class Showcase {
  private readonly confirm = inject(Confirm);

  protected readonly modalOpen = signal(false);
  protected readonly answer = signal('');

  protected readonly questions = [
    { title: 'How is a phone checked?', answer: 'The seller tests the screen, battery and ports.' },
    { title: 'Can I send it back?', answer: 'Yes, within 14 days of delivery.' },
    { title: 'How long is delivery?', answer: 'Most phones arrive in two to four days.' },
  ];
  protected readonly steps = [
    { title: 'Search', text: 'Filter by brand, price and condition.' },
    { title: 'Compare', text: 'See battery health and storage side by side.' },
    { title: 'Ask', text: 'Send the seller a question.' },
    { title: 'Buy', text: 'Pay safely, and track the parcel.' },
    { title: 'Review', text: 'Tell others how it went.' },
  ];

  protected async askToDelete(): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: 'Delete this listing?',
      message: 'This can’t be undone.',
      confirmLabel: 'Delete',
      destructive: true,
    });
    this.answer.set(confirmed ? 'You chose Delete.' : 'You chose Cancel.');
  }
}
