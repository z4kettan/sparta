export const CUSTOMER_STATUSES = ['Lead', 'Active', 'Inactive'] as const;

export type CustomerStatus = (typeof CUSTOMER_STATUSES)[number];

export interface Customer {
  id: number;
  name: string;
  company: string;
  email: string;
  status: CustomerStatus;
  spent: number;
}

/** The part of a customer that people fill in. */
export type CustomerDetails = Pick<Customer, 'name' | 'company' | 'email' | 'status'>;

/** Made-up customers to start with. */
export const SAMPLE_CUSTOMERS: readonly Customer[] = [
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
