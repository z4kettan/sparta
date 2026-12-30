import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { email, form, FormRoot, minLength, required } from '@angular/forms/signals';
import { TextField } from './text-field';

@Component({
  imports: [FormRoot, TextField],
  template: `
    <form [formRoot]="form">
      <ui-text-field label="Email" type="email" hint="Work email" [field]="form.email" />
      <ui-text-field label="Password" type="password" [field]="form.password" />
      <button type="submit">Save</button>
    </form>
  `,
})
class Host {
  readonly model = signal({ email: '', password: 'abc' });
  readonly form = form(
    this.model,
    (path) => {
      required(path.email, { message: 'Enter your email.' });
      email(path.email);
      minLength(path.password, 8);
    },
    { submission: { action: async () => undefined } },
  );
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const root: HTMLElement = fixture.nativeElement;
  const [emailInput, passwordInput] = root.querySelectorAll('input');
  const errors = () =>
    [...root.querySelectorAll('[role=alert]:not([hidden])')].map((el) => el.textContent.trim());
  const type = async (input: HTMLInputElement, value: string) => {
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };
  return { fixture, root, emailInput, passwordInput, errors, type };
}

describe('TextField', () => {
  it('links the label and hint to the input, and updates the form', async () => {
    const { fixture, root, emailInput, type } = await setup();
    expect(emailInput.labels?.[0].textContent).toBe('Email');
    expect(emailInput.getAttribute('aria-required')).toBe('true');
    expect(emailInput.getAttribute('aria-describedby')).toBe(
      root.querySelector('[data-slot=field-description]')?.id,
    );
    await type(emailInput, 'a@b.co');
    expect(fixture.componentInstance.model().email).toBe('a@b.co');
  });

  it('shows errors only after submit, with a standard message when the rule has none', async () => {
    const { fixture, root, emailInput, errors, type } = await setup();
    expect(errors()).toEqual([]);

    root.querySelector('button[type=submit]')?.dispatchEvent(new MouseEvent('click'));
    await fixture.whenStable();
    expect(errors()).toEqual(['Enter your email.', 'Use at least 8 characters.']);

    await type(emailInput, 'nope');
    expect(errors()[0]).toBe('Enter a valid email, like name@example.com.');
  });

  it('can show the password', async () => {
    const { fixture, root, passwordInput } = await setup();
    const toggle = root.querySelector<HTMLButtonElement>('[aria-label="Show password"]');
    expect(passwordInput.type).toBe('password');
    toggle?.click();
    await fixture.whenStable();
    expect(passwordInput.type).toBe('text');
    expect(toggle?.getAttribute('aria-pressed')).toBe('true');
  });
});
