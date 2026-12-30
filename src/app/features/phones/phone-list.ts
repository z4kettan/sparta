import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { SliderField } from '@common/slider-field';

interface Phone {
  readonly name: string;
  readonly details: string;
  readonly price: number;
  readonly battery: number;
  readonly condition: string;
  readonly image: string;
}

/** Example listings. A real site would load these from its server. */
const PHONES: readonly Phone[] = [
  {
    name: 'Galaxy S23 Ultra',
    details: '512 GB, lavender',
    price: 565,
    battery: 94,
    condition: 'No marks. Pen included.',
    image: '/phones/galaxy-s23-ultra-lavender.webp',
  },
  {
    name: 'Pixel 6 Pro',
    details: '128 GB, black',
    price: 235,
    battery: 86,
    condition: 'Light scratches on the back.',
    image: '/phones/pixel-6-pro.webp',
  },
  {
    name: 'Galaxy A34',
    details: '128 GB, silver',
    price: 155,
    battery: 91,
    condition: 'One small dent by the charging port.',
    image: '/phones/galaxy-a34.webp',
  },
  {
    name: 'Nothing Phone (2)',
    details: '256 GB, dark grey',
    price: 310,
    battery: 89,
    condition: 'No marks. Box included.',
    image: '/phones/nothing-phone-2.webp',
  },
  {
    name: 'Galaxy S23 Ultra',
    details: '512 GB, black',
    price: 540,
    battery: 88,
    condition: 'Worn edges. Screen is clean.',
    image: '/phones/galaxy-s23-ultra-black.webp',
  },
  {
    name: 'Galaxy A15',
    details: '128 GB, blue',
    price: 110,
    battery: 97,
    condition: 'No marks.',
    image: '/phones/galaxy-a15.webp',
  },
];

/** The phones for sale, with a budget slider. */
@Component({
  selector: 'app-phone-list',
  imports: [CurrencyPipe, NgOptimizedImage, SliderField],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <div class="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
      <ui-slider-field
        class="w-full max-w-sm"
        label="Your budget"
        [field]="filter.budget"
        [min]="100"
        [max]="600"
        [step]="25"
        [format]="toDollars"
      />
      <p class="text-muted-foreground" role="status">
        {{ phones().length }} {{ phones().length === 1 ? 'phone' : 'phones' }}
      </p>
    </div>

    <ul class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      @for (phone of phones(); track phone.image) {
        <li class="flex flex-col gap-4" animate.enter="motion-rise">
          <img
            class="aspect-square w-full rounded-xl bg-[oklch(0.91_0.005_260)] object-cover"
            width="900"
            height="900"
            alt=""
            [ngSrc]="phone.image"
          />
          <div class="flex flex-col gap-1">
            <div class="flex items-baseline justify-between gap-4 text-xl font-bold">
              <h3>{{ phone.name }}</h3>
              <span>{{ phone.price | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
            </div>
            <p class="text-muted-foreground">{{ phone.details }}</p>
            <p class="mt-2">Battery {{ phone.battery }}%. {{ phone.condition }}</p>
          </div>
        </li>
      } @empty {
        <li class="text-muted-foreground col-span-full py-12 text-lg">
          Nothing at this price right now. The lowest price is {{ toDollars(lowest) }}.
        </li>
      }
    </ul>
  `,
})
export class PhoneList {
  protected readonly filter = form(signal({ budget: 600 }));
  protected readonly phones = computed(() =>
    PHONES.filter((phone) => phone.price <= this.filter.budget().value()),
  );

  protected readonly lowest = Math.min(...PHONES.map((phone) => phone.price));
  protected readonly toDollars = (value: number) => `$${value}`;
}
