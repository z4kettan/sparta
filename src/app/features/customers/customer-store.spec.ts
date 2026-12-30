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
    expect(customers[0]).toMatchObject({ ...details, id: 9, spent: 0 });
    expect(customers.find(({ id }) => id === 1)).toMatchObject({ name: 'Renamed', spent: 4210 });
    expect(customers.some(({ id }) => id === 2)).toBe(false);
  });

  it('writes changes and notes to the activity, newest first', () => {
    const store = reload();
    const customer = () => store.customers().find(({ id }) => id === 6)!;
    const { name, company, email } = customer();
    store.update(6, { name, company, email, status: 'Active' });
    store.addNote(6, 'Signed');
    const [note] = customer().notes;
    store.removeNote(6, note.id);
    expect(customer().notes).not.toContainEqual(note);
    store.restoreNote(6, note);

    expect(customer().notes[0]).toEqual(note);
    expect(customer().activity.map(({ text }) => text)).toEqual([
      'Note restored',
      'Note deleted',
      'Note added',
      'Status changed from Lead to Active',
      'Note added',
      'Customer added',
    ]);
  });

  it('adds empty notes and activity to customers saved before those existed', () => {
    localStorage.setItem('sparta.customers', JSON.stringify([{ id: 1, name: 'Old' }]));
    expect(reload().customers()).toEqual([{ id: 1, name: 'Old', notes: [], activity: [] }]);
  });

  it('starts from the sample customers when the saved data is unreadable', () => {
    localStorage.setItem('sparta.customers', '{broken');
    expect(reload().customers()).toHaveLength(8);
  });
});
