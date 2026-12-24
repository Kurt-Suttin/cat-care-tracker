import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('renders both cats, upcoming vaccines and confirmations', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Cat Care Tracker');
    expect(page.querySelectorAll('.cat-card').length).toBe(2);
    expect(page.querySelectorAll('.upcoming-item').length).toBe(4);
    expect(page.querySelectorAll('.confirmation-item').length).toBe(3);
    expect(page.textContent).toContain('No outcome is recorded');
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
