import { type Day, daysFromToday, toDay } from '../../shared/day';

export interface Task {
  id: string;
  title: string;
  due: Day | null;
  customerId: number | null;
  /** Milliseconds since 1970. Null while the task is open. */
  completedAt: number | null;
  createdAt: number;
}

/** The part of a task that people fill in. */
export type TaskDetails = Pick<Task, 'title' | 'due' | 'customerId'>;

/** Made-up tasks to start with, due around today. */
export function sampleTasks(): readonly Task[] {
  const samples: [title: string, dueInDays: number | null, customerId: number | null][] = [
    ['Send print samples', -2, 6],
    ['Email the spring catalogue', 0, 1],
    ['Call about the delivery date', 1, 3],
    ['Send a price list', 5, 7],
    ['Tidy up old contacts', null, null],
  ];
  return samples.map(([title, dueInDays, customerId], index) => ({
    id: `sample-${index}`,
    title,
    due: dueInDays === null ? null : toDay(daysFromToday(dueInDays)),
    customerId,
    completedAt: null,
    createdAt: index,
  }));
}
