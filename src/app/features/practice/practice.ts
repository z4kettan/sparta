import { Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideHeart } from '@ng-icons/lucide';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTooltip } from '@spartan-ng/helm/tooltip';
import { Modal, ModalFooter } from '@common/modal';
import { email, form, FormRoot, pattern, required } from '@angular/forms/signals';
import { TextField } from '@common/text-field';
import { CurrencyPipe } from '@angular/common';
import { Phone, PHONES } from './phones.data';

@Component({
  selector: 'app-practice',
  imports: [
    HlmBadge,
    HlmButton,
    HlmCardImports,
    HlmTooltip,
    NgIcon,
    Modal,
    ModalFooter,
    FormRoot,
    TextField,
    CurrencyPipe,
  ],
  providers: [provideIcons({ lucideHeart })],
  template: `
    <h1 class="text-2xl font-semibold mb-6">Phones for Sale</h1>

    <ul class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      @for (phone of phones(); track phone.id) {
        <li hlmCard>
          <div hlmCardHeader>
            <h2 hlmCardTitle>{{ phone.name }}</h2>
            <p>{{ phone.details }}</p>
          </div>
          <div hlmCardContent class="flex items-center justify-between">
            <span class="text-lg font-semibold">
              {{ phone.price | currency: 'USD' : 'symbol' : '1.0-0' }}
            </span>
            <span hlmBadge variant="outline">{{ phone.sold ? 'Sold' : phone.condition }}</span>
          </div>
          <div hlmCardFooter class="mt-auto gap-2">
            <button
              hlmBtn
              variant="success"
              class="flex-1"
              [attr.aria-label]="(phone.sold ? 'Sold: ' : 'Buy ') + phone.name"
              [disabled]="phone.sold"
              (click)="buy(phone)"
            >
              {{ phone.sold ? 'Sold' : 'Buy' }}
            </button>
            <button
              hlmBtn
              variant="outline"
              size="icon"
              hlmTooltip="Save for later"
              [attr.aria-label]="'Save ' + phone.name"
              [attr.aria-pressed]="phone.saved"
              (click)="toggleSaved(phone)"
            >
              <ng-icon name="lucideHeart" [class.text-destructive]="phone.saved" />
            </button>
          </div>
        </li>
      } @empty {
        <li class="text-center text-muted-foreground">No phones available for sale.</li>
      }
    </ul>

    <ui-modal
      size="sm"
      title="Buy {{ selected()?.name }}?"
      [description]="selected()?.details"
      [closeOnOutsideClick]="false"
      [(open)]="buying"
    >
      <form class="flex flex-col gap-4" [formRoot]="order">
        <p class="text-sm">You pay only after you have checked the phone.</p>
        <ui-text-field
          label="Your Email"
          type="email"
          autocomplete="email"
          placeholder="name@example.com"
          hint="The seller will write to you here."
          [field]="order.email"
        />
        <ui-text-field
          label="Your Phone"
          type="tel"
          autocomplete="tel"
          placeholder="(555) 555-5555"
          hint="The seller will call you here."
          [field]="order.phone"
        />
        <div uiModalFooter>
          <button hlmBtn type="button" variant="outline" (click)="cancel()">Cancel</button>
          <button hlmBtn type="submit" variant="success">Confirm</button>
        </div>
      </form>
    </ui-modal>
  `,
})
export class Practice {
  protected readonly phones = signal(PHONES);
  protected readonly selected = signal<Phone | null>(null);
  protected readonly buying = signal(false);

  private readonly model = signal({ email: '', phone: '' });

  protected readonly order = form(
    this.model,
    (path) => {
      required(path.email, { message: 'Enter your email.' });
      email(path.email, { message: 'Enter a valid email, like name@example.com.' });
      required(path.phone, { message: 'Enter your phone number.' });
      pattern(path.phone, /^[\d\s()+-]{7,}$/, {
        message: 'Enter a valid phone number, like (555) 555-5555.',
      });
    },
    {
      submission: {
        action: async () => {
          const phone = this.selected();
          if (phone) this.update(phone.id, { sold: true });
          this.buying.set(false);
        },
      },
    },
  );

  protected buy(phone: Phone): void {
    this.selected.set(phone);
    this.order().reset({ email: '', phone: '' });
    this.buying.set(true);
  }

  protected cancel(): void {
    this.buying.set(false);
  }

  protected toggleSaved(phone: Phone): void {
    this.update(phone.id, { saved: !phone.saved });
  }

  private update(id: number, changes: Partial<Phone>): void {
    this.phones.update((phones) =>
      phones.map((phone) => (phone.id === id ? { ...phone, ...changes } : phone)),
    );
  }
}
