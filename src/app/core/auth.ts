import { computed, DOCUMENT, inject, Service, signal } from '@angular/core';

const STORAGE_KEY = 'sparta.email';

/**
 * Demo-only session: it remembers an email for the current tab and never checks
 * the password. Swap `signIn` for a real API call when there is a backend.
 */
@Service()
export class Auth {
  private readonly storage = inject(DOCUMENT).defaultView?.sessionStorage;
  private readonly _email = signal(this.storage?.getItem(STORAGE_KEY) ?? null);

  readonly email = this._email.asReadonly();
  readonly isSignedIn = computed(() => this._email() !== null);

  signIn(email: string): void {
    this.storage?.setItem(STORAGE_KEY, email);
    this._email.set(email);
  }

  signOut(): void {
    this.storage?.removeItem(STORAGE_KEY);
    this._email.set(null);
  }
}
