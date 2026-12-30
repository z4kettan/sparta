/** A calendar day as "2026-12-30". Has no time zone, and sorts correctly as text. */
export type Day = string;

export function toDay(date: Date): Day {
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function fromDay(day: Day): Date {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date);
}

export function today(): Day {
  return toDay(new Date());
}

/** The date `count` days from today. */
export function daysFromToday(count: number): Date {
  const date = fromDay(today());
  date.setDate(date.getDate() + count);
  return date;
}

/** "Yesterday", "Today", "Tomorrow", or a date such as "Tue, Jan 5". */
export function describeDay(day: Day, locale: string): string {
  const date = fromDay(day);
  const now = fromDay(today());
  // Rounded, because a day is 23 or 25 hours long when the clocks change.
  const distance = Math.round((date.getTime() - now.getTime()) / 86_400_000);
  if (Math.abs(distance) <= 1) {
    const text = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(distance, 'day');
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === now.getFullYear() ? undefined : 'numeric',
  }).format(date);
}
