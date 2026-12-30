import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  type ActivatedRouteSnapshot,
  provideRouter,
  withComponentInputBinding,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions({
        skipInitialTransition: true,
        // The slow login -> loading -> dashboard morph. Other pages change quickly. See styles.css.
        onViewTransitionCreated: ({ transition, from, to }) => {
          if (isIntro(from) || isIntro(to)) transition.types?.add('intro');
        },
      }),
    ),
  ],
};

function isIntro(route: ActivatedRouteSnapshot): boolean {
  const path = route.firstChild?.routeConfig?.path;
  return path === 'login' || path === 'loading';
}
