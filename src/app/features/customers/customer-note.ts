import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePencil, lucideTrash2 } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmTooltip } from '@spartan-ng/helm/tooltip';
import { Timestamp } from '../../shared/timestamp';
import type { Note } from './customers.data';
import { NoteEditor } from './note-editor';

/** One note. Turns into a text box while it is being edited. */
@Component({
  selector: 'app-customer-note',
  imports: [HlmButton, HlmItemImports, HlmTooltip, NgIcon, NoteEditor, Timestamp],
  providers: [provideIcons({ lucidePencil, lucideTrash2 })],
  host: { class: 'block' },
  template: `
    <div hlmItem variant="outline">
      @if (editing()) {
        <app-note-editor
          class="flex-1"
          label="Edit note"
          submitLabel="Save note"
          [cancellable]="true"
          [editorId]="'note-' + note().id"
          [initialText]="note().text"
          (saved)="save($event)"
          (cancelled)="stopEditing()"
          (keydown.escape)="stopEditing()"
        />
      } @else {
        <div hlmItemContent>
          <p class="wrap-anywhere whitespace-pre-wrap">{{ note().text }}</p>
          <app-timestamp [at]="note().createdAt" />
        </div>
        <div hlmItemActions class="gap-0 self-start">
          <button
            #editButton
            hlmBtn
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Edit note"
            hlmTooltip="Edit note"
            (click)="startEditing()"
          >
            <ng-icon name="lucidePencil" />
          </button>
          <button
            hlmBtn
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Delete note"
            hlmTooltip="Delete note"
            (click)="remove.emit()"
          >
            <ng-icon name="lucideTrash2" />
          </button>
        </div>
      }
    </div>
  `,
})
export class CustomerNote {
  private readonly injector = inject(Injector);
  private readonly editor = viewChild(NoteEditor);
  private readonly editButton = viewChild<string, ElementRef<HTMLElement>>('editButton', {
    read: ElementRef,
  });

  readonly note = input.required<Note>();
  readonly changed = output<string>();
  readonly remove = output();

  protected readonly editing = signal(false);

  protected startEditing(): void {
    this.editing.set(true);
    afterNextRender(() => this.editor()?.focus(), { injector: this.injector });
  }

  protected stopEditing(): void {
    this.editing.set(false);
    afterNextRender(() => this.editButton()?.nativeElement.focus(), { injector: this.injector });
  }

  protected save(text: string): void {
    if (text !== this.note().text) this.changed.emit(text);
    this.stopEditing();
  }
}
