import { Component, input } from '@angular/core';
import { HlmBadge, type BadgeVariants } from '@spartan-ng/helm/badge';
import type { CustomerStatus } from './customers.data';

@Component({
  selector: 'app-customer-status-badge',
  imports: [HlmBadge],
  host: { class: 'inline-flex' },
  template: `<span hlmBadge [variant]="variants[status()]">{{ status() }}</span>`,
})
export class CustomerStatusBadge {
  readonly status = input.required<CustomerStatus>();

  protected readonly variants: Record<CustomerStatus, BadgeVariants['variant']> = {
    Lead: 'outline',
    Active: 'default',
    Inactive: 'secondary',
  };
}
