import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Auth } from './core/auth';

describe('routing', () => {
  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('sends signed-out visitors to the login page', async () => {
    await RouterTestingHarness.create('/dashboard');
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('sends signed-in users past the login page', async () => {
    TestBed.inject(Auth).signIn('leo@example.com');
    await RouterTestingHarness.create('/login');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });

  it('shows errors and stays put when the login form is empty', async () => {
    const harness = await RouterTestingHarness.create('/login');
    const page = harness.routeNativeElement!;
    page.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await harness.fixture.whenStable();
    expect(page.textContent).toContain('Enter your email.');
    expect(page.textContent).toContain('Enter your password.');
    expect(TestBed.inject(Auth).isSignedIn()).toBe(false);
  });

  it('logs out from the sidebar', async () => {
    TestBed.inject(Auth).signIn('leo@example.com');
    const harness = await RouterTestingHarness.create('/customers');
    const page: HTMLElement = harness.fixture.nativeElement;
    [...page.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Log out')!.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Auth).isSignedIn()).toBe(false);
    expect(TestBed.inject(Router).url).toBe('/login');
  });
});
