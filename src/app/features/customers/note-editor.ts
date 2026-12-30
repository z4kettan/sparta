import { Component, ElementRef, input, linkedSignal, output, viewChild } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';
import { HlmTextarea } from '@spartan-ng/helm/textarea';

/** The text box for writing a new note or changing an existing one. */
@Component({
  selector: 'app-note-editor',
  imports: [FormField, FormRoot, HlmButton, HlmFieldImports, HlmKbdImports, HlmTextarea],
  template: `
    <form #formElement class="flex flex-col gap-3" [formRoot]="noteForm">
      <div hlmField>
        <label hlmFieldLabel class="sr-only" [for]="editorId()">{{ label() }}</label>
        <textarea
          #textarea
          hlmTextarea
          rows="3"
          class="field-sizing-content min-h-20"
          placeholder="Write a note"
          [id]="editorId()"
          [formField]="noteForm.text"
          (keydown.control.enter)="formElement.requestSubmit()"
          (keydown.meta.enter)="formElement.requestSubmit()"
        ></textarea>
      </div>
      <div class="flex items-center gap-2">
        <button hlmBtn type="submit" size="sm">{{ submitLabel() }}</button>
        @if (cancellable()) {
          <button hlmBtn type="button" size="sm" variant="ghost" (click)="cancelled.emit()">
            Cancel
          </button>
        }
        <span class="text-muted-foreground ms-auto hidden items-center gap-1 text-xs sm:flex">
          <kbd hlmKbd>Ctrl</kbd>
          <kbd hlmKbd>Enter</kbd>
          to save
        </span>
      </div>
    </form>
  `,
})
export class NoteEditor {
  private readonly textarea = viewChild.required<ElementRef<HTMLTextAreaElement>>('textarea');

  readonly editorId = input.required<string>();
  readonly label = input.required<string>();
  readonly submitLabel = input.required<string>();
  readonly initialText = input('');
  readonly cancellable = input(false);

  readonly saved = output<string>();
  readonly cancelled = output();

  private readonly model = linkedSignal(() => ({ text: this.initialText() }));

  protected readonly noteForm = form(this.model, {
    submission: {
      action: async () => {
        const text = this.model().text.trim();
        if (text) this.saved.emit(text);
        else this.focus();
      },
    },
  });

  focus(): void {
    this.textarea().nativeElement.focus();
  }

  /** Empties the box, ready for the next note. */
  clear(): void {
    this.noteForm().reset({ text: '' });
  }
}
