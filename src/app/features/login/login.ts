import { Component, inject, signal } from '@angular/core';
import { email, form, FormRoot, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { TextField } from '@common/text-field';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { Auth } from '../../core/auth';
import { Emblem } from '../../shared/emblem';

@Component({
  selector: 'app-login',
  imports: [Emblem, FormRoot, HlmButton, HlmFieldImports, TextField],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  private readonly model = signal({ email: '', password: '' });

  protected readonly loginForm = form(
    this.model,
    (path) => {
      required(path.email, { message: 'Enter your email.' });
      email(path.email, { message: 'Enter a valid email, like name@example.com.' });
      required(path.password, { message: 'Enter your password.' });
      minLength(path.password, 8, { message: 'Use at least 8 characters.' });
    },
    {
      submission: {
        action: async () => {
          this.auth.signIn(this.model().email);
          await this.router.navigateByUrl('/loading', { replaceUrl: true });
        },
      },
    },
  );
}
