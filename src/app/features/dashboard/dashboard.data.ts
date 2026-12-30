/** Made-up sample data. Replace with API calls when there is a backend. */

export interface MonthRow {
  month: string;
  revenue: number;
  lastYearRevenue: number;
  orders: number;
  lastYearOrders: number;
  customers: number;
  lastYearCustomers: number;
}

const month = (
  name: string,
  revenue: number,
  lastYearRevenue: number,
  orders: number,
  lastYearOrders: number,
  customers: number,
  lastYearCustomers: number,
): MonthRow => ({
  month: name,
  revenue,
  lastYearRevenue,
  orders,
  lastYearOrders,
  customers,
  lastYearCustomers,
});

export const MONTHS: readonly MonthRow[] = [
  month('Jan', 31200, 27400, 412, 381, 96, 88),
  month('Feb', 29800, 28100, 398, 390, 91, 93),
  month('Mar', 34600, 29900, 451, 408, 118, 97),
  month('Apr', 37100, 31200, 473, 421, 124, 102),
  month('May', 35900, 33800, 466, 449, 109, 111),
  month('Jun', 41300, 34100, 522, 452, 141, 108),
  month('Jul', 43800, 36700, 548, 483, 137, 119),
  month('Aug', 42100, 38200, 531, 502, 122, 126),
  month('Sep', 47500, 37900, 589, 497, 158, 121),
  month('Oct', 51200, 41600, 627, 538, 163, 134),
  month('Nov', 58900, 47300, 718, 604, 192, 157),
  month('Dec', 63400, 52800, 764, 667, 187, 171),
];

export type OrderStatus = 'Paid' | 'Pending' | 'Refunded';

export interface Order {
  id: string;
  customer: string;
  date: string;
  status: OrderStatus;
  total: number;
}

export const ORDERS: readonly Order[] = [
  { id: '4817', customer: 'Helena Marsh', date: 'Dec 29', status: 'Paid', total: 248 },
  { id: '4816', customer: 'Idris Okafor', date: 'Dec 29', status: 'Pending', total: 92.5 },
  { id: '4815', customer: 'Yuki Tanabe', date: 'Dec 28', status: 'Paid', total: 416.2 },
  { id: '4814', customer: 'Mateo Rivas', date: 'Dec 28', status: 'Refunded', total: 64 },
  { id: '4813', customer: 'Priya Nair', date: 'Dec 27', status: 'Paid', total: 139.9 },
];

export interface Channel {
  name: string;
  share: number;
}

export const CHANNELS: readonly Channel[] = [
  { name: 'Direct', share: 38 },
  { name: 'Search', share: 27 },
  { name: 'Email', share: 21 },
  { name: 'Social', share: 14 },
];
