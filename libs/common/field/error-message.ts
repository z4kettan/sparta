import { NgValidationError, type ValidationError } from '@angular/forms/signals';

/** The text to show for a form error. Uses the rule's own message if it has one. */
export function errorMessage(error: ValidationError): string {
  if (error.message) return error.message;
  if (error instanceof NgValidationError) {
    switch (error.kind) {
      case 'required':
        return 'Fill in this field.';
      case 'email':
        return 'Enter a valid email, like name@example.com.';
      case 'minLength':
        return `Use at least ${error.minLength} characters.`;
      case 'maxLength':
        return `Use at most ${error.maxLength} characters.`;
    }
  }
  return 'Check this value.';
}
