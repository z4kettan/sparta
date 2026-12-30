import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // The login -> loading -> dashboard morph is styled in styles.css.
    provideRouter(routes, withViewTransitions({ skipInitialTransition: true })),
  ],
};
