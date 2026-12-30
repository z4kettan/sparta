# Sparta

A base for Angular websites, built on [Spartan](https://www.spartan.ng) and Tailwind. It has form fields that show their own errors, modals, tables, landing page sections, light and dark colours, and six styles to switch between.

You can [start a new project](#start-a-new-project) from it or [add it to an existing one](#add-it-to-an-existing-project).

## Try it

You need Node 22 (22.22.3 or newer), 24 (24.15 or newer) or 26.

```bash
npm install
npm start
```

Open http://localhost:4200. The sign-in is a demo and accepts any email and password. The **Components** page shows the fields, modals and tables, and `/phones` is an example landing page.

## What's where

| Folder        | What it holds                                                                                                                                        |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `libs/common` | The components to use in your pages, such as `ui-text-field`, `ui-modal` and `ui-data-table`                                                         |
| `libs/theme`  | Colours, styles, dark mode and the style picker                                                                                                      |
| `libs/ui`     | Spartan's own components, such as buttons and cards                                                                                                  |
| `src/app`     | The demo app. `features/showcase` has an example of each component in `libs/common` except the landing page sections, which are in `features/phones` |

A form field is one element. The rules live in the form, and the field shows the errors:

```html
<ui-text-field label="Email" type="email" [field]="form.email" />
```

## Change the look

- **Colours:** edit `libs/theme/colors.css`. Each colour is there twice, once for light and once for dark.
- **Corners and font:** change `--radius` and `--font-sans` in `libs/theme/theme.css`.
- **Default style:** the choices are nova, vega, lyra, maia, mira and luma. Change `nova` in `DEFAULT_STYLE` in `libs/theme/theme.ts`, and in the `<html>` class, the stylesheet link and `classList.replace` in `src/index.html`.
- **Let visitors choose:** add `<ui-theme-picker />` from `@theme/picker` to a page. For a dark mode switch, call `setDark()` on the `Theme` service from `@theme`.

## Start a new project

### 1. Copy the repo

On GitHub, choose **Use this template**, then **Create a new repository**. If the button is missing, the repo's owner can turn on **Template repository** in the repo's settings. Clone your new repo and run `npm install`.

### 2. Rename it

- `package.json`: the `name`.
- `angular.json`: the project name, and the same name in both `buildTarget` lines.
- `src/index.html`: the `<title>`.
- `sparta.theme` and `sparta.style`: the names the visitor's choices are saved under. They must match in `src/index.html`, `libs/theme/theme.ts` and `libs/theme/theme.spec.ts`.

Then run `npm install` again to update `package-lock.json`.

### 3. Remove the demo

Keep any page you want to build on. To remove them all, delete these:

- `src/app/core`, `src/app/features` and `src/app/shared`
- `src/app/app.spec.ts`
- `public/phones`

Uninstall the landing page's font:

```bash
npm uninstall @fontsource-variable/schibsted-grotesk
```

Then replace four files.

`src/styles.css`

```css
@import '../libs/theme/theme.css';
```

`src/app/app.routes.ts`

```ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'My site',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
];
```

`src/app/app.config.ts`

```ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { SITE_URL } from '@common/page-meta';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Change this to the address of the live site.
    { provide: SITE_URL, useValue: 'https://example.com' },
    provideClientHydration(withEventReplay()),
    provideRouter(routes, withComponentInputBinding()),
  ],
};
```

`src/app/app.config.server.ts`

```ts
import { type ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, RenderMode, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';

export const serverConfig: ApplicationConfig = mergeApplicationConfig(appConfig, {
  providers: [
    provideServerRendering(
      withRoutes([
        // Public pages, built as ready-made HTML so search engines can read them.
        { path: '', renderMode: RenderMode.Prerender },
        // Everything else is drawn in the browser.
        { path: '**', renderMode: RenderMode.Client },
      ]),
    ),
  ],
});
```

### 4. Add your first page

`src/app/features/home/home.ts`

```ts
import { Component, signal } from '@angular/core';
import { email, form, FormRoot, required } from '@angular/forms/signals';
import { Modal } from '@common/modal';
import { TextField } from '@common/text-field';
import { HlmButton } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-home',
  imports: [FormRoot, HlmButton, Modal, TextField],
  template: `
    <main class="mx-auto flex max-w-sm flex-col gap-6 px-4 py-16">
      <h1 class="text-2xl font-semibold">Stay in touch</h1>
      <form class="flex flex-col gap-4" [formRoot]="signUp">
        <ui-text-field label="Email" type="email" [field]="signUp.email" />
        <button hlmBtn type="submit">Sign up</button>
      </form>
      <ui-modal title="Thank you" [(open)]="done">
        <p>We will write to {{ model().email }}.</p>
      </ui-modal>
    </main>
  `,
})
export class Home {
  protected readonly done = signal(false);
  protected readonly model = signal({ email: '' });
  protected readonly signUp = form(
    this.model,
    (path) => {
      required(path.email);
      email(path.email);
    },
    { submission: { action: async () => this.done.set(true) } },
  );
}
```

### 5. Check it

```bash
npm run build
npx ng test --watch=false
npm start
```

## Add it to an existing project

### 1. Check the Angular version

These components need Angular 22, and the project has to use the `@angular/build:application` builder. Run `npx ng version` in your project. If it is older, upgrade one major version at a time with the [Angular update guide](https://angular.dev/update-guide), and check that the app works after each one. Commit before you go on.

### 2. Copy the files

From this repo to the root of your project, copy:

- the `libs` folder
- `components.json`
- `.postcssrc.json`

### 3. Install the packages

```bash
npm install @angular/cdk@22 @angular/forms@22 @ng-icons/core@32 @ng-icons/lucide@32 @spartan-ng/brain@1 @tanstack/angular-charts@0.16.0 @tanstack/charts@0.16.0 class-variance-authority@0.7 cn@0.5 embla-carousel@8 embla-carousel-angular@22 gsap@3 ngx-scrollbar@19
npm install -D @spartan-ng/cli@1 @tailwindcss/postcss@4 postcss@8 prettier@3 tailwindcss@4 tw-animate-css@1
```

### 4. Tell TypeScript about them

In `tsconfig.json`, add this to `compilerOptions`:

```json
"paths": {
  "@common/*": ["./libs/common/*/index.ts"],
  "@theme": ["./libs/theme/index.ts"],
  "@theme/picker": ["./libs/theme/theme-picker.ts"],
  "@spartan-ng/helm/*": ["./libs/ui/*/src/index.ts"]
}
```

### 5. Add the stylesheets

Create `src/theme.css`:

```css
@import '../libs/theme/theme.css';
```

In `angular.json`, find `styles` under `build` > `options`. Put `src/theme.css` first, keep your own stylesheet after it, then add the six styles:

```json
"styles": [
  "src/theme.css",
  "src/styles.css",
  { "input": "libs/theme/styles/nova.css", "bundleName": "style-nova", "inject": false },
  { "input": "libs/theme/styles/vega.css", "bundleName": "style-vega", "inject": false },
  { "input": "libs/theme/styles/lyra.css", "bundleName": "style-lyra", "inject": false },
  { "input": "libs/theme/styles/maia.css", "bundleName": "style-maia", "inject": false },
  { "input": "libs/theme/styles/mira.css", "bundleName": "style-mira", "inject": false },
  { "input": "libs/theme/styles/luma.css", "bundleName": "style-luma", "inject": false }
]
```

In the same file, add this under `build` > `configurations` > `production`:

```json
"optimization": {
  "scripts": true,
  "fonts": true,
  "styles": { "minify": true, "inlineCritical": false }
}
```

### 6. Load the style

In your `src/index.html`:

1. Add `class="style-nova"` to the `<html>` element.
2. Copy the `<link … data-style>` line and the `<script>` below it from this repo's `src/index.html` into the `<head>`.

### 7. Make room for your old CSS

Your old global CSS would override the new components, so put it in the `legacy` layer, which ranks below them. Rename `src/styles.css` to `src/old.css` and create a new `src/styles.css`:

```css
@import './old.css' layer(legacy);
```

If you use Sass, rename `src/styles.scss` to `src/old.scss` and create a new `src/styles.scss`:

```scss
@use 'sass:meta';

@layer legacy {
  @include meta.load-css('old');
}
```

Rules for plain elements, such as `button { … }` or `h1 { … }`, still reach new pages wherever a component leaves a property unset. An old `button` rule can make a new button's text unreadable, for example. Add this to the end of each of those selectors:

```css
button:where(:not(.new-page *, .cdk-overlay-container *)) {
  background: navy;
}
```

Then wrap each new page in this element. It also keeps the font and background of your old `body` rule out:

```html
<div class="new-page bg-background text-foreground font-sans">…</div>
```

Popups open outside that element, so they keep the old `body` font until you remove it.

**Bootstrap:** it shares class names with Tailwind, and they clash. `p-4` means a different size in each and Bootstrap's wins everywhere. Tailwind's `collapse` hides Bootstrap's collapsible panels even when they are open. Plan to replace Bootstrap rather than keep both.

### 8. Try it

Restart `ng serve`, then add a component to one of your pages. The [example page](#4-add-your-first-page) above works here too.

The first download grows, so the build may warn about its size. Load pages with `loadComponent` to keep it small, and raise the `initial` budget in `angular.json` if you still need to.

Convert one page at a time. When no page needs the old CSS, delete it along with the `new-page` wrappers.

## Good to know

- **Restart `ng serve` after changing `angular.json`.** Until you do, the app can appear without any styles.
- **Add a public page to the ready-made HTML:** list it in `src/app/app.config.server.ts`, and call `setPageMeta()` in the page for its search and link previews.
- **Put the site online:** run `npm run build` and upload the `browser` folder inside `dist`. Set your host to answer unknown addresses with `index.csr.html`, or with `index.html` if your project doesn't have that file.
- **Update Spartan's components:** update `@spartan-ng/brain` and `@spartan-ng/cli`, commit, then run `npm run spartan:sync`. It overwrites `libs/ui` and the six styles, so use the diff to put back our changes in `hlm-date-picker.ts` and `hlm-popover-content.ts`. In an existing project, run `node libs/theme/sync-spartan.mjs`. Don't use `ng g @spartan-ng/cli:ui`, because its components can't switch styles.
- **Photos:** the ones in `public/phones` need a credit if you use them. The credits are in `public/phones/credits.txt`.
