import { TestBed } from '@angular/core/testing';
import { Theme } from './theme';

const root = document.documentElement;
const links = () => [...document.head.querySelectorAll<HTMLLinkElement>('link[rel=stylesheet]')];
const finish = (href: string, event: 'load' | 'error') =>
  links()
    .find((link) => link.href.endsWith(href))
    ?.dispatchEvent(new Event(event));

describe('Theme', () => {
  afterEach(() => {
    localStorage.clear();
    root.className = '';
    links().forEach((link) => link.remove());
  });

  it('applies and remembers dark mode', () => {
    const theme = TestBed.inject(Theme);
    expect(theme.isDark()).toBe(false);

    theme.setDark(true);
    expect(theme.isDark()).toBe(true);
    expect(root.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('sparta.theme')).toBe('dark');

    theme.setDark(false);
    expect(root.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('sparta.theme')).toBe('light');
  });

  it('keeps the old style until the new one has loaded', async () => {
    const theme = TestBed.inject(Theme);
    const first = theme.setStyle('nova');
    finish('style-nova.css', 'load');
    await first;

    const second = theme.setStyle('maia');
    expect(root.classList.contains('style-nova')).toBe(true);
    finish('style-maia.css', 'load');
    await second;

    expect(root.className).toBe('style-maia');
    expect(links()).toHaveLength(1);
    expect(theme.style()).toBe('maia');
    expect(localStorage.getItem('sparta.style')).toBe('maia');
  });

  it('uses the last pick when an earlier one loads late', async () => {
    const theme = TestBed.inject(Theme);
    const slow = theme.setStyle('lyra');
    const quick = theme.setStyle('luma');
    finish('style-luma.css', 'load');
    await quick;
    finish('style-lyra.css', 'load');
    await slow;

    expect(theme.style()).toBe('luma');
    expect(links()).toHaveLength(1);
  });

  it('stays on the old style when the new one fails to load', async () => {
    const theme = TestBed.inject(Theme);
    const first = theme.setStyle('nova');
    finish('style-nova.css', 'load');
    await first;

    const broken = theme.setStyle('vega');
    finish('style-vega.css', 'error');
    await expect(broken).rejects.toThrow('vega');
    expect(root.className).toBe('style-nova');
    expect(theme.style()).toBe('nova');
    expect(links()).toHaveLength(1);
  });

  it('ignores a saved style that does not exist', () => {
    localStorage.setItem('sparta.style', 'unknown');
    expect(TestBed.inject(Theme).style()).toBe('nova');
  });
});
