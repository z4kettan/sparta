import { TestBed } from '@angular/core/testing';
import { Theme } from './theme';

describe('Theme', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('applies and remembers the chosen theme', () => {
    const theme = TestBed.inject(Theme);
    expect(theme.isDark()).toBe(false);

    theme.setDark(true);
    expect(theme.isDark()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('sparta.theme')).toBe('dark');

    theme.setDark(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('sparta.theme')).toBe('light');
  });
});
