import { TestBed } from '@angular/core/testing';
import { daysFromToday, toDay } from '../../shared/day';
import { CustomerStore } from '../customers/customer-store';
import { TaskStore } from './task-store';

describe('TaskStore', () => {
  const inDays = (count: number) => toDay(daysFromToday(count));

  function reload() {
    TestBed.resetTestingModule();
    return TestBed.inject(TaskStore);
  }

  beforeEach(() => localStorage.setItem('sparta.tasks', '[]'));
  afterEach(() => localStorage.clear());

  it('sorts by due date, with undated tasks last', () => {
    const store = reload();
    store.add({ title: 'Undated', due: null, customerId: null });
    store.add({ title: 'Later', due: inDays(3), customerId: null });
    store.add({ title: 'Late', due: inDays(-1), customerId: null });

    expect(
      reload()
        .tasks()
        .map(({ title }) => title),
    ).toEqual(['Late', 'Later', 'Undated']);
  });

  it('counts only open tasks that are late or due today', () => {
    const store = reload();
    for (const due of [inDays(-1), inDays(0), inDays(1), null]) {
      store.add({ title: 'Task', due, customerId: null });
    }
    expect(store.dueCount()).toBe(2);

    store.setDone(store.tasks()[0].id, true);
    expect(store.dueCount()).toBe(1);
  });

  it('deletes a customer’s tasks along with the customer', () => {
    const store = reload();
    store.add({ title: 'Theirs', due: null, customerId: 1 });
    store.add({ title: 'Other', due: null, customerId: 2 });
    TestBed.inject(CustomerStore).remove(1);

    expect(store.tasks().map(({ title }) => title)).toEqual(['Other']);
  });
});
