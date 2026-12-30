import { Component, input, linkedSignal, output } from '@angular/core';
import { form, FormRoot } from '@angular/forms/signals';
import { TextareaField } from '@common/textarea-field';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

/** The text box for writing a new note or changing an existing one. */
@Component({
  selector: 'app-note-editor',
  imports: [FormRoot, HlmButton, HlmKbdImports, TextareaField],
  template: `
    <form #formElement class="flex flex-col gap-3" [formRoot]="noteForm">
      <ui-textarea-field
        hideLabel
        placeholder="Write a note"
        [label]="label()"
        [inputId]="editorId()"
        [field]="noteForm.text"
        (keydown.control.enter)="formElement.requestSubmit()"
        (keydown.meta.enter)="formElement.requestSubmit()"
      />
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
    this.noteForm.text().focusBoundControl();
  }

  /** Empties the box, ready for the next note. */
  clear(): void {
    this.noteForm().reset({ text: '' });
  }
}
