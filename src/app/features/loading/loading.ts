import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { HlmButton } from '@spartan-ng/helm/button';
import { Emblem } from '../../shared/emblem';

const DURATION_MS = 3200;
const REDUCED_MOTION_DURATION_MS = 1000;
/** Lets the full ring register before the screen lifts away. */
const FINISH_PAUSE_MS = 250;
/** Where the ring waits if the dashboard code is still downloading. */
const HOLD_AT = 0.9;
const STEPS = ['Signing you in', 'Gathering your numbers', 'Drawing the charts', 'Almost ready'];

/**
 * Shown between login and dashboard. It preloads the dashboard's code while the
 * ring fills, and stays up for a minimum time so the animation can finish.
 */
@Component({
  selector: 'app-loading',
  imports: [Emblem, HlmButton],
  template: `
    <main
      class="vt-panel bg-brand text-brand-foreground flex h-svh flex-col items-center justify-center gap-10 overflow-hidden"
    >
      <h1 class="sr-only">Loading your dashboard</h1>
      <div
        role="progressbar"
        aria-label="Loading your dashboard"
        aria-valuemin="0"
        aria-valuemax="100"
        [attr.aria-valuenow]="percent()"
      >
        <app-emblem class="vt-emblem size-40" [progress]="progress() * 100" />
      </div>

      @if (failed()) {
        <div role="alert" class="flex flex-col items-center gap-4">
          <p>The dashboard didn’t load. Check your connection and try again.</p>
          <button hlmBtn variant="secondary" (click)="reload()">Try again</button>
        </div>
      } @else {
        <div class="flex flex-col items-center gap-2">
          <p class="text-5xl font-light tracking-tight tabular-nums" aria-hidden="true">
            {{ percent() }}
          </p>
          <div role="status" class="text-brand-foreground/70 h-6">
            @for (label of steps; track label) {
              @if (label === step()) {
                <p class="motion-safe:animate-in fade-in-0 slide-in-from-bottom-2 duration-500">
                  {{ label }}
                </p>
              }
            }
          </div>
        </div>
      }
    </main>
  `,
})
export class Loading {
  private readonly router = inject(Router);
  private readonly window = inject(DOCUMENT).defaultView;

  protected readonly steps = STEPS;
  protected readonly progress = signal(0);
  protected readonly failed = signal(false);
  protected readonly percent = computed(() => Math.round(this.progress() * 100));
  protected readonly step = computed(
    () => STEPS[Math.min(STEPS.length - 1, Math.floor(this.progress() * STEPS.length))],
  );

  private dashboardReady = false;
  private frame = 0;
  private finishTimer = 0;

  constructor() {
    afterNextRender(() => {
      this.preloadDashboard();
      this.animate();
    });
    inject(DestroyRef).onDestroy(() => {
      this.window?.cancelAnimationFrame(this.frame);
      this.window?.clearTimeout(this.finishTimer);
    });
  }

  protected reload(): void {
    this.window?.location.reload();
  }

  private async preloadDashboard(): Promise<void> {
    try {
      await Promise.all([import('../shell/shell'), import('../dashboard/dashboard')]);
      this.dashboardReady = true;
    } catch {
      this.window?.cancelAnimationFrame(this.frame);
      this.failed.set(true);
    }
  }

  private animate(): void {
    const window = this.window;
    if (!window) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? REDUCED_MOTION_DURATION_MS : DURATION_MS;
    const start = window.performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, Math.max(0, now - start) / duration);
      const eased = elapsed * elapsed * (3 - 2 * elapsed);
      this.progress.set(this.dashboardReady ? eased : Math.min(eased, HOLD_AT));

      if (this.progress() < 1) {
        this.frame = window.requestAnimationFrame(tick);
      } else {
        this.finishTimer = window.setTimeout(
          () => void this.router.navigateByUrl('/dashboard', { replaceUrl: true }),
          FINISH_PAUSE_MS,
        );
      }
    };
    this.frame = window.requestAnimationFrame(tick);
  }
}
