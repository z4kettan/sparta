import {
  DOCUMENT,
  type EnvironmentProviders,
  inject,
  provideAppInitializer,
  Service,
  signal,
} from '@angular/core';

/** Spartan's styles. Each one is a stylesheet in `libs/theme/styles`, listed in angular.json. */
export const STYLES = ['nova', 'vega', 'lyra', 'maia', 'mira', 'luma'] as const;
export type Style = (typeof STYLES)[number];

const DEFAULT_STYLE: Style = 'nova';
/** Also read by the inline script in index.html, which sets dark mode before first paint. */
const MODE_KEY = 'sparta.theme';
const STYLE_KEY = 'sparta.style';

/** Light or dark, and which Spartan style the components wear. Both are remembered. */
@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly storage = this.document.defaultView?.localStorage;

  private readonly _isDark = signal(this.root.classList.contains('dark'));
  readonly isDark = this._isDark.asReadonly();

  private readonly _style = signal(this.savedStyle());
  readonly style = this._style.asReadonly();

  /** The stylesheet in use, or the one that is loading to replace it. */
  private link?: HTMLLinkElement;

  setDark(dark: boolean): void {
    this.root.classList.toggle('dark', dark);
    this.storage?.setItem(MODE_KEY, dark ? 'dark' : 'light');
    this._isDark.set(dark);
  }

  /** Loads the style, then swaps it in. The old one stays until then, so nothing flickers. */
  async setStyle(style: Style): Promise<void> {
    const previous = this.link;
    const link = this.document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `style-${style}.css`;
    this.link = link;
    const loaded = new Promise<boolean>((resolve) => {
      link.onload = () => resolve(true);
      link.onerror = () => resolve(false);
    });
    this.document.head.append(link);

    const ok = await loaded;
    // Another style was picked while this one was loading.
    if (this.link !== link) {
      link.remove();
      return;
    }
    if (!ok) {
      link.remove();
      this.link = previous;
      throw new Error(`Could not load the ${style} style.`);
    }

    this.root.classList.remove(...STYLES.map((name) => `style-${name}`));
    this.root.classList.add(`style-${style}`);
    this.document.head.querySelectorAll('link[data-style]').forEach((element) => element.remove());
    link.dataset['style'] = style;
    this.storage?.setItem(STYLE_KEY, style);
    this._style.set(style);
  }

  private savedStyle(): Style {
    const saved = this.storage?.getItem(STYLE_KEY);
    return STYLES.find((style) => style === saved) ?? DEFAULT_STYLE;
  }
}

/** Loads the saved style before the app starts, so it never shows without one. */
export function provideTheme(): EnvironmentProviders {
  return provideAppInitializer(() => {
    const theme = inject(Theme);
    return theme.setStyle(theme.style()).catch((error: unknown) => console.error(error));
  });
}
