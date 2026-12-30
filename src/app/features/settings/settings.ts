import { Component, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { CheckboxField } from '@common/checkbox-field';
import { TextField } from '@common/text-field';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { ThemePicker } from '@theme/picker';
import { PageHeading } from '../../shared/page-heading';

/** Where the user picks how the app looks. */
@Component({
  selector: 'app-settings',
  imports: [
    CheckboxField,
    HlmBadge,
    HlmButton,
    HlmCardImports,
    PageHeading,
    TextField,
    ThemePicker,
  ],
  host: { class: 'contents' },
  templateUrl: './settings.html',
})
export class Settings {
  protected readonly sample = form(signal({ name: 'Maya Chen', updates: true }));
}
