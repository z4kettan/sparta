export const CUSTOMER_STATUSES = ['Lead', 'Active', 'Inactive'] as const;

export type CustomerStatus = (typeof CUSTOMER_STATUSES)[number];

export interface Customer {
  id: number;
  name: string;
  company: string;
  email: string;
  status: CustomerStatus;
  spent: number;
  /** Newest first. */
  notes: readonly Note[];
  /** Newest first. */
  activity: readonly Activity[];
}

export interface Note {
  id: string;
  text: string;
  /** Milliseconds since 1970, like every time here. */
  createdAt: number;
}

export interface Activity {
  id: string;
  kind: 'added' | 'edited' | 'status' | 'note';
  text: string;
  at: number;
}

/** The part of a customer that people fill in. */
export type CustomerDetails = Pick<Customer, 'name' | 'company' | 'email' | 'status'>;

/** Up to two letters for the avatar. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  return [words[0], ...words.slice(1).slice(-1)]
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

/** Made-up customers to start with. */
const SAMPLES: readonly Omit<Customer, 'notes' | 'activity'>[] = [
  {
    id: 1,
    name: 'Helena Marsh',
    company: 'Marsh & Co',
    email: 'helena@marsh.example',
    status: 'Active',
    spent: 4210,
  },
  {
    id: 2,
    name: 'Idris Okafor',
    company: 'Okafor Studio',
    email: 'idris@okafor.example',
    status: 'Active',
    spent: 1892.5,
  },
  {
    id: 3,
    name: 'Yuki Tanabe',
    company: 'Tanabe Foods',
    email: 'yuki@tanabe.example',
    status: 'Active',
    spent: 7316.2,
  },
  {
    id: 4,
    name: 'Mateo Rivas',
    company: 'Rivas Travel',
    email: 'mateo@rivas.example',
    status: 'Inactive',
    spent: 640,
  },
  {
    id: 5,
    name: 'Priya Nair',
    company: 'Nair Textiles',
    email: 'priya@nair.example',
    status: 'Active',
    spent: 2839.9,
  },
  {
    id: 6,
    name: 'Tomasz Wolski',
    company: 'Wolski Print',
    email: 'tomasz@wolski.example',
    status: 'Lead',
    spent: 0,
  },
  {
    id: 7,
    name: 'Amara Diallo',
    company: 'Diallo Design',
    email: 'amara@diallo.example',
    status: 'Lead',
    spent: 0,
  },
  {
    id: 8,
    name: 'Signe Holm',
    company: 'Holm Outdoor',
    email: 'signe@holm.example',
    status: 'Inactive',
    spent: 1175,
  },
];

const SAMPLE_NOTES: Record<number, readonly Note[]> = {
  1: [
    {
      id: 'note-2',
      text: 'Wants the spring catalogue as a PDF before the end of January.',
      createdAt: Date.UTC(2026, 11, 14, 10, 20),
    },
    {
      id: 'note-1',
      text: 'Prefers email over phone. Helena signs off on all orders herself.',
      createdAt: Date.UTC(2026, 9, 2, 14, 5),
    },
  ],
  6: [
    {
      id: 'note-3',
      text: 'Met at the print fair. Asked for prices on small runs.',
      createdAt: Date.UTC(2026, 10, 19, 9, 45),
    },
  ],
};

export const SAMPLE_CUSTOMERS: readonly Customer[] = SAMPLES.map((customer) => {
  const notes = SAMPLE_NOTES[customer.id] ?? [];
  return {
    ...customer,
    notes,
    activity: [
      ...notes.map(({ id, createdAt }) => ({
        id: `activity-${id}`,
        kind: 'note' as const,
        text: 'Note added',
        at: createdAt,
      })),
      {
        id: `added-${customer.id}`,
        kind: 'added',
        text: 'Customer added',
        at: Date.UTC(2026, customer.id, 3, 9, 30),
      },
    ],
  };
});
