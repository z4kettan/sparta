import { DestroyRef, inject, InjectionToken } from '@angular/core';
import { Meta, type MetaDefinition } from '@angular/platform-browser';

/** The address of the live site, without a slash at the end. Link previews need full addresses. */
export const SITE_URL = new InjectionToken<string>('SITE_URL');

/**
 * Sets what search results and link previews show. Call it in the constructor of a public page.
 * The page's title comes from its route.
 */
export function setPageMeta(page: {
  title: string;
  description: string;
  /** Starts with a slash. */
  path: string;
  /** Starts with a slash. About 1200 by 630 pixels works best. */
  image: string;
}): void {
  const meta = inject(Meta);
  const site = inject(SITE_URL);
  const tags: MetaDefinition[] = [
    { name: 'description', content: page.description },
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: page.title },
    { property: 'og:description', content: page.description },
    { property: 'og:url', content: site + page.path },
    { property: 'og:image', content: site + page.image },
  ];
  tags.forEach((tag) => meta.updateTag(tag));
  inject(DestroyRef).onDestroy(() =>
    tags.forEach((tag) =>
      meta.removeTag(tag.name ? `name="${tag.name}"` : `property="${tag.property}"`),
    ),
  );
}
