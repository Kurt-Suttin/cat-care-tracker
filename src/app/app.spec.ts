import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('renders profiles, upcoming vaccines and the retained history without a confirmation section', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Cat Care Tracker');
    expect(page.querySelectorAll('.cat-card').length).toBe(2);
    expect(page.querySelectorAll('.upcoming-item').length).toBe(4);
    expect(page.textContent).not.toContain('Needs confirmation');
    expect(page.querySelectorAll('.birthday-banner').length).toBe(2);
    expect(page.querySelector<HTMLImageElement>('#profile-Athena img')?.getAttribute('src')).toBe('images/athena.png');
    expect(page.querySelector<HTMLImageElement>('#profile-Zeus img')?.getAttribute('src')).toBe('images/zeus.png');
    expect(page.textContent).toContain('4.44 lb');
    expect(page.textContent).toContain('11.01 lb');
    expect(page.textContent).toContain('No outcome is recorded');
  });

  it('filters each history independently without removing records', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const cards = fixture.nativeElement.querySelectorAll('.cat-card') as NodeListOf<HTMLElement>;
    const vaccines = Array.from(cards[0].querySelectorAll<HTMLButtonElement>('.history-filters button'))
      .find((button) => button.textContent === 'Vaccines')!;
    vaccines.click();
    await fixture.whenStable();
    expect(vaccines.getAttribute('aria-pressed')).toBe('true');
    expect(cards[0].querySelectorAll('tbody tr').length).toBe(3);
    expect(cards[1].querySelectorAll('tbody tr').length).toBe(25);
    const all = cards[0].querySelector<HTMLButtonElement>('.history-filters button')!;
    all.click();
    await fixture.whenStable();
    expect(cards[0].querySelectorAll('tbody tr').length).toBe(13);
  });

  it('provides direct profile links in the page navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('nav a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#upcoming-title', '#profile-Athena', '#profile-Zeus',
    ]);
    expect(page.textContent).not.toContain('View profile');
  });

  it('sorts each cat history independently', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const cards = fixture.nativeElement.querySelectorAll('.cat-card') as NodeListOf<HTMLElement>;
    const athenaNameHeader = cards[0].querySelectorAll('th')[2];
    const zeusDateHeader = cards[1].querySelectorAll('th')[0];
    athenaNameHeader.querySelector('button')!.click();
    await fixture.whenStable();
    expect(athenaNameHeader.getAttribute('aria-sort')).toBe('ascending');
    expect(zeusDateHeader.getAttribute('aria-sort')).toBe('descending');
    expect(cards[0].querySelector('.record-cell strong')?.textContent).toBe('4.44 lb');
  });
});
