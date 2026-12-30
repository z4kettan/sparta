import { DOCUMENT, inject, Service, signal } from '@angular/core';

/** Also read by the inline script in index.html, which sets the theme before first paint. */
const STORAGE_KEY = 'sparta.theme';

@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly _isDark = signal(this.document.documentElement.classList.contains('dark'));

  readonly isDark = this._isDark.asReadonly();

  setDark(dark: boolean): void {
    this.document.documentElement.classList.toggle('dark', dark);
    this.document.defaultView?.localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    this._isDark.set(dark);
  }
}
