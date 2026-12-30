import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  type ActivatedRouteSnapshot,
  provideRouter,
  withComponentInputBinding,
  withViewTransitions,
} from '@angular/router';
import { SITE_URL } from '@common/page-meta';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Change this to the address of the live site.
    { provide: SITE_URL, useValue: 'https://example.com' },
    provideClientHydration(withEventReplay()),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions({
        skipInitialTransition: true,
        // The slow login -> loading -> dashboard morph. Other pages change quickly. See styles.css.
        onViewTransitionCreated: ({ transition, from, to }) => {
          // A link to another part of the same page only scrolls.
          if (deepest(from).routeConfig === deepest(to).routeConfig) transition.skipTransition();
          if (isIntro(from) || isIntro(to)) transition.types?.add('intro');
        },
      }),
    ),
  ],
};

function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  return route.firstChild ? deepest(route.firstChild) : route;
}

function isIntro(route: ActivatedRouteSnapshot): boolean {
  const path = route.firstChild?.routeConfig?.path;
  return path === 'login' || path === 'loading';
}
