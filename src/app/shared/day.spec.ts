import { daysFromToday, describeDay, fromDay, toDay } from './day';

describe('day', () => {
  it('keeps the same calendar day in both directions', () => {
    expect(toDay(fromDay('2026-03-01'))).toBe('2026-03-01');
    expect(toDay(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
  });

  it('names the days around today', () => {
    const describeIn = (count: number) => describeDay(toDay(daysFromToday(count)), 'en-US');
    expect([-1, 0, 1].map(describeIn)).toEqual(['Yesterday', 'Today', 'Tomorrow']);
    expect(describeDay('2020-02-29', 'en-US')).toBe('Sat, Feb 29, 2020');
  });
});
