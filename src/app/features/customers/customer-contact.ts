import { Component, input } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { CopyButton } from '../../shared/copy-button';
import type { Customer } from './customers.data';

@Component({
  selector: 'app-customer-contact',
  imports: [CopyButton, HlmCardImports],
  host: { class: 'block' },
  template: `
    <section hlmCard>
      <div hlmCardHeader>
        <h2 hlmCardTitle>Contact</h2>
      </div>
      <div hlmCardContent>
        <dl class="grid grid-cols-[auto_1fr] items-center gap-x-8 gap-y-3">
          <dt class="text-muted-foreground">Email</dt>
          <dd class="flex min-w-0 items-center gap-1">
            <a
              class="focus-visible:ring-ring/50 rounded-sm wrap-anywhere underline-offset-4 outline-none hover:underline focus-visible:ring-3"
              [href]="'mailto:' + customer().email"
              >{{ customer().email }}</a
            >
            <app-copy-button
              label="Copy email"
              copiedLabel="Email copied"
              [text]="customer().email"
            />
          </dd>
          <dt class="text-muted-foreground">Company</dt>
          <dd class="wrap-anywhere">{{ customer().company || 'None' }}</dd>
        </dl>
      </div>
    </section>
  `,
})
export class CustomerContact {
  readonly customer = input.required<Customer>();
}
