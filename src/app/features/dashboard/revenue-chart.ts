import { CurrencyPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { HLM_CHART_THEME, HlmChartImports, hlmChartTooltip } from '@spartan-ng/helm/chart';
import { areaY, defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { MonthRow } from './dashboard.data';

const THIS_YEAR = 'var(--chart-1)';
const LAST_YEAR = 'var(--muted-foreground)';

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
const compactUsd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
});

@Component({
  selector: 'app-revenue-chart',
  imports: [CurrencyPipe, HlmChartImports],
  template: `
    <ul class="mb-4 flex gap-4 text-sm" aria-hidden="true">
      <li class="flex items-center gap-2">
        <span class="bg-chart-1 h-0.5 w-4"></span>
        This year
      </li>
      <li class="flex items-center gap-2">
        <span class="border-muted-foreground w-4 border-t-2 border-dashed"></span>
        Last year
      </li>
    </ul>

    <tanstack-chart hlmChart [options]="options()" />

    <table class="sr-only">
      <caption>
        Revenue by month
      </caption>
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">This year</th>
          <th scope="col">Last year</th>
        </tr>
      </thead>
      <tbody>
        @for (row of rows(); track row.month) {
          <tr>
            <th scope="row">{{ row.month }}</th>
            <td>{{ row.revenue | currency: 'USD' : 'symbol' : '1.0-0' }}</td>
            <td>{{ row.lastYearRevenue | currency: 'USD' : 'symbol' : '1.0-0' }}</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  host: { class: 'relative block' },
})
export class RevenueChart {
  readonly rows = input.required<readonly MonthRow[]>();

  protected readonly options = computed(() => ({
    definition: this.define(this.rows()),
    ariaLabel: 'Revenue by month, this year against last year',
    height: 280,
  }));

  private define(rows: readonly MonthRow[]) {
    return defineChart({
      marks: [
        areaY(rows, { id: 'fill', x: 'month', y: 'revenue', fill: THIS_YEAR, fillOpacity: 0.1 }),
        lineY(rows, {
          id: 'last-year',
          x: 'month',
          y: 'lastYearRevenue',
          stroke: LAST_YEAR,
          strokeWidth: 2,
          strokeDasharray: '4 4',
        }),
        lineY(rows, {
          id: 'this-year',
          x: 'month',
          y: 'revenue',
          stroke: THIS_YEAR,
          strokeWidth: 2,
        }),
        crosshair({ y: false }),
      ],
      scales: {
        x: { scale: () => scalePoint<string>().padding(0.1) },
        y: {
          scale: scaleLinear,
          nice: true,
          grid: true,
          axis: {
            line: false,
            ticks: { count: 4, format: (value: number) => compactUsd.format(value) },
          },
        },
      },
      // The library fades axis labels, so start from a darker ink to keep them readable.
      theme: { ...HLM_CHART_THEME, muted: 'var(--foreground)' },
      focus: 'nearest-x',
      maxFocusDistance: Number.POSITIVE_INFINITY,
      tooltip: hlmChartTooltip<MonthRow, string, number>({
        content: ([point]) => ({
          title: point.datum.month,
          rows: [
            { label: 'This year', value: usd.format(point.datum.revenue), color: THIS_YEAR },
            {
              label: 'Last year',
              value: usd.format(point.datum.lastYearRevenue),
              color: LAST_YEAR,
            },
          ],
        }),
      }),
    });
  }
}
