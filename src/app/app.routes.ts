import { Routes } from '@angular/router';
import { guestGuard, signedInGuard } from './core/auth.guards';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    title: 'Sign in · Sparta',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
  },
  {
    // Public, and prerendered: see app.config.server.ts.
    path: 'phones',
    title: 'Relay: used phones, checked before you pay',
    loadComponent: () => import('./features/phones/phones').then((m) => m.Phones),
  },
  {
    path: 'loading',
    title: 'Loading · Sparta',
    canActivate: [signedInGuard],
    loadComponent: () => import('./features/loading/loading').then((m) => m.Loading),
  },
  {
    path: '',
    canActivate: [signedInGuard],
    loadComponent: () => import('./features/shell/shell').then((m) => m.Shell),
    children: [
      {
        path: 'dashboard',
        title: 'Overview · Sparta',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'tasks',
        title: 'Tasks · Sparta',
        loadComponent: () => import('./features/tasks/tasks').then((m) => m.Tasks),
      },
      {
        path: 'components',
        title: 'Components · Sparta',
        loadComponent: () => import('./features/showcase/showcase').then((m) => m.Showcase),
      },
      {
        path: 'settings',
        title: 'Settings · Sparta',
        loadComponent: () => import('./features/settings/settings').then((m) => m.Settings),
      },
      {
        path: 'practice',
        title: 'Practice · Sparta',
        loadComponent: () => import('./features/practice/practice').then((m) => m.Practice),
      },
      {
        path: 'customers',
        title: 'Customers · Sparta',
        loadComponent: () => import('./features/customers/customers').then((m) => m.Customers),
      },
      {
        path: 'customers/:id',
        title: 'Customer · Sparta',
        loadComponent: () =>
          import('./features/customers/customer-page').then((m) => m.CustomerPage),
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
