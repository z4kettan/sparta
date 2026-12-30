import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const signedInGuard: CanActivateFn = () =>
  inject(Auth).isSignedIn() || inject(Router).parseUrl('/login');

export const guestGuard: CanActivateFn = () =>
  !inject(Auth).isSignedIn() || inject(Router).parseUrl('/dashboard');
