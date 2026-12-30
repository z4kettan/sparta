import { Component, ElementRef, inject, input } from '@angular/core';
import { toast } from '@spartan-ng/brain/sonner';
import { CustomerNote } from './customer-note';
import { CustomerStore } from './customer-store';
import type { Customer, Note } from './customers.data';
import { NoteEditor } from './note-editor';

@Component({
  selector: 'app-customer-notes',
  imports: [CustomerNote, NoteEditor],
  host: { class: 'flex max-w-2xl flex-col' },
  template: `
    <app-note-editor
      #editor
      editorId="new-note"
      label="New note"
      submitLabel="Add note"
      (saved)="add($event); editor.clear()"
    />

    <ul class="flex flex-col pt-3" aria-label="Notes">
      @for (note of customer().notes; track note.id) {
        <li class="grid" animate.enter="motion-unfold" animate.leave="motion-fold">
          <div class="min-h-0 overflow-hidden">
            <app-customer-note
              class="pt-3"
              [note]="note"
              (changed)="store.updateNote(customer().id, note.id, $event)"
              (remove)="remove(note)"
            />
          </div>
        </li>
      }
    </ul>
  `,
})
export class CustomerNotes {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly store = inject(CustomerStore);

  readonly customer = input.required<Customer>();

  protected add(text: string): void {
    this.store.addNote(this.customer().id, text);
  }

  protected remove(note: Note): void {
    const { id } = this.customer();
    this.store.removeNote(id, note.id);
    // The delete button is about to go, so move focus to the tab's content.
    this.host.closest<HTMLElement>('[role=tabpanel]')?.focus({ preventScroll: true });
    toast.success('Note deleted', {
      action: { label: 'Undo', onClick: () => this.store.restoreNote(id, note) },
    });
  }
}
