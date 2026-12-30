import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Customers } from './customers';

describe('Customers', () => {
  beforeEach(() => localStorage.clear());

  async function setup() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Customers);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const button = (label: string) =>
      [...page.querySelectorAll('button')].find((b) => b.textContent?.trim() === label)!;
    return {
      page,
      rows: () => page.querySelectorAll('tbody tr').length,
      search: async (text: string) => {
        const input = page.querySelector('input')!;
        input.value = text;
        input.dispatchEvent(new Event('input'));
        await fixture.whenStable();
      },
      click: async (label: string) => {
        button(label).click();
        await fixture.whenStable();
      },
    };
  }

  it('combines the search with the status filter', async () => {
    const { rows, search, click } = await setup();
    expect(rows()).toBe(8);

    await click('Lead');
    expect(rows()).toBe(2);

    await search('AMARA');
    expect(rows()).toBe(1);
  });

  it('offers a way back when nothing matches', async () => {
    const { page, rows, search, click } = await setup();
    await search('nobody');
    expect(page.textContent).toContain('No customers match');

    await click('Clear filters');
    expect(rows()).toBe(8);
  });
});
