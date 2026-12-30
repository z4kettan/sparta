import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Accordion, AccordionItem } from '@common/accordion';
import {
  CallToAction,
  Hero,
  type Plan,
  Pricing,
  ScrollStory,
  Section,
  SiteFooter,
  SiteHeader,
  type SiteLink,
  type Step,
  Steps,
  type StoryPart,
  type Testimonial,
  Testimonials,
} from '@common/marketing';
import { setPageMeta } from '@common/page-meta';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMoon, lucideSun } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { Theme } from '@theme';
import { PhoneList } from './phone-list';

/**
 * Example landing page for a used phone marketplace. It is prerendered: see app.config.server.ts.
 * Its colours and font are in brand.css. The listings, prices and quotes are made up.
 */
@Component({
  selector: 'app-phones',
  imports: [
    Accordion,
    AccordionItem,
    CallToAction,
    Hero,
    HlmButton,
    NgIcon,
    NgOptimizedImage,
    PhoneList,
    Pricing,
    ScrollStory,
    Section,
    SiteFooter,
    SiteHeader,
    Steps,
    Testimonials,
  ],
  providers: [provideIcons({ lucideMoon, lucideSun })],
  host: { class: 'brand-relay block' },
  templateUrl: './phones.html',
})
export class Phones {
  protected readonly theme = inject(Theme);

  protected readonly links: SiteLink[] = [
    { label: 'Phones', href: '/phones#list' },
    { label: 'Checks', href: '/phones#checks' },
    { label: 'Selling', href: '/phones#selling' },
    { label: 'Questions', href: '/phones#questions' },
  ];

  protected readonly checks: StoryPart[] = [
    {
      title: 'Battery',
      text: 'The seller reads the battery health from the phone itself. You see the number before you buy.',
      image: '/phones/check-battery.webp',
      alt: 'An opened phone with its battery showing',
    },
    {
      title: 'Cameras',
      text: 'Every lens is photographed up close, and the listing includes a picture taken with each one.',
      image: '/phones/check-camera.webp',
      alt: 'Three camera lenses on the back of a silver phone',
    },
    {
      title: 'Screen',
      text: 'The screen is shown switched off and in bright light, so scratches have nowhere to hide.',
      image: '/phones/check-screen.webp',
      alt: 'A black phone lying face up with its screen off',
    },
    {
      title: 'Ports and buttons',
      text: 'Charging, speakers and every button are tested. Anything that fails is written in the listing.',
      image: '/phones/check-port.webp',
      alt: 'The charging port at the bottom of a phone',
    },
  ];

  protected readonly steps: Step[] = [
    {
      title: 'You pay Relay',
      text: 'We hold the money. The seller knows it is there, and sends the phone.',
    },
    {
      title: 'You try the phone',
      text: 'You have 48 hours after delivery to compare it with the listing.',
    },
    {
      title: 'The seller gets paid',
      text: 'We pass the money on once you are happy. If you sent the phone back, you get it all back.',
    },
  ];

  protected readonly quotes: Testimonial[] = [
    {
      quote: 'The scratch in the photo was the only scratch on the phone.',
      name: 'Ines Duarte',
      role: 'Bought a Pixel 6 Pro',
    },
    {
      quote: 'I sold three old phones in a week, and nobody argued about the price.',
      name: 'Tomasz Wilk',
      role: 'Sells as a private person',
    },
    {
      quote: 'Buyers ask fewer questions, because the battery health is already there.',
      name: 'Amara Osei',
      role: 'Runs a repair shop',
    },
  ];

  protected readonly plans: Plan[] = [
    {
      name: 'Now and then',
      price: '6%',
      per: 'of the price, when it sells',
      features: ['Free to list', 'Up to 5 phones at a time', 'Paid within 2 days'],
      action: { label: 'List a phone', href: '/login' },
      recommended: true,
    },
    {
      name: 'Shop',
      price: '$29',
      per: 'a month, plus 3% of each sale',
      features: ['As many phones as you like', 'Your own shop page', 'Paid the same day'],
      action: { label: 'Open a shop', href: '/login' },
    },
  ];

  protected readonly questions = [
    {
      title: 'How are sellers verified?',
      answer:
        'Sellers show an official ID and confirm their bank account. Shops also send their business registration.',
    },
    {
      title: 'Could the phone be stolen or locked?',
      answer:
        'We compare its serial number with lists of stolen phones, and the seller has to remove their account before sending it.',
    },
    {
      title: 'Who pays if I send it back?',
      answer:
        'If the phone does not match the listing, the seller pays for the return. If you changed your mind, you do.',
    },
    {
      title: 'Will it work with my network?',
      answer: 'Each listing says whether the phone is tied to a network. Most are not.',
    },
  ];

  constructor() {
    setPageMeta({
      title: 'Relay: used phones, checked before you pay',
      description:
        'Buy used phones from verified sellers. Every listing shows the battery health, the faults and photos of the actual phone.',
      path: '/phones',
      image: '/phones/share.jpg',
    });
  }
}
