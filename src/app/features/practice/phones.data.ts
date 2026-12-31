export interface Phone {
  readonly id: number;
  readonly name: string;
  readonly details: string;
  readonly condition: string;
  readonly price: number;
  readonly saved: boolean;
  readonly sold: boolean;
}

export const PHONES: readonly Phone[] = [
  {
    id: 1,
    name: 'Pixel 6 Pro',
    details: '128 GB, unlocked',
    condition: 'Like new',
    price: 289,
    saved: false,
    sold: false,
  },
  {
    id: 2,
    name: 'Galaxy S23 Ultra',
    details: '256 GB, unlocked',
    condition: 'Good',
    price: 540,
    saved: false,
    sold: false,
  },
  {
    id: 3,
    name: 'Nothing Phone 2',
    details: '256 GB, unlocked',
    condition: 'Like new',
    price: 335,
    saved: false,
    sold: false,
  },
  {
    id: 4,
    name: 'Galaxy A34',
    details: '128 GB, unlocked',
    condition: 'Fair',
    price: 145,
    saved: false,
    sold: false,
  },
];
