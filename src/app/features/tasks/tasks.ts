import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading';
import { TaskList } from './task-list';

@Component({
  selector: 'app-tasks',
  imports: [PageHeading, TaskList],
  host: { class: 'flex max-w-3xl flex-col gap-6' },
  template: `
    <div class="flex flex-col gap-1">
      <h1 appPageHeading>Tasks</h1>
      <p class="text-muted-foreground text-sm">Saved in this browser only</p>
    </div>
    <app-task-list />
  `,
})
export class Tasks {}
