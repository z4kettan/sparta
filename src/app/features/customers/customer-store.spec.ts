import { TestBed } from '@angular/core/testing';
import { CustomerStore } from './customer-store';

describe('CustomerStore', () => {
  /** A new store, as after reloading the page. */
  function reload() {
    TestBed.resetTestingModule();
    return TestBed.inject(CustomerStore);
  }

  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  it('keeps added, edited and deleted customers after a reload', () => {
    const details = { name: 'Ada', company: '', email: 'ada@example.com', status: 'Lead' } as const;
    const store = reload();
    store.add(details);
    store.update(1, { ...details, name: 'Renamed' });
    store.remove(2);

    const customers = reload().customers();
    expect(customers).toHaveLength(8);
    expect(customers[0]).toEqual({ ...details, id: 9, spent: 0 });
    expect(customers.find(({ id }) => id === 1)).toMatchObject({ name: 'Renamed', spent: 4210 });
    expect(customers.some(({ id }) => id === 2)).toBe(false);
  });

  it('starts from the sample customers when the saved data is unreadable', () => {
    localStorage.setItem('sparta.customers', '{broken');
    expect(reload().customers()).toHaveLength(8);
  });
});
