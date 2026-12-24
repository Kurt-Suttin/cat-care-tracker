import { ageFromDob, countdown, todayInChicago } from './dates';

describe('countdown', () => {
  const today = '2026-01-31';

  it('marks a past date overdue', () => {
    expect(countdown('2026-01-30', today)).toEqual({ days: -1, color: 'red', label: '1 day overdue' });
  });

  it('marks today amber', () => {
    expect(countdown(today, today)).toEqual({ days: 0, color: 'amber', label: 'Due today' });
  });

  it('marks 30 days away amber across a month boundary', () => {
    expect(countdown('2026-03-02', today)).toEqual({ days: 30, color: 'amber', label: '30 days remaining' });
  });

  it('marks dates more than 30 days away green', () => {
    expect(countdown('2027-01-31', today)).toEqual({ days: 365, color: 'green', label: '365 days remaining' });
    expect(countdown('2026-03-03', today).color).toBe('green');
  });

  it('uses the Chicago calendar day independent of the runtime time zone', () => {
    expect(todayInChicago(new Date('2026-03-08T05:30:00Z'))).toBe('2026-03-07');
    expect(todayInChicago(new Date('2026-03-08T08:30:00Z'))).toBe('2026-03-08');
    expect(countdown('2026-03-09', '2026-03-08').days).toBe(1);
  });
});

describe('ageFromDob', () => {
  it('counts completed months and years', () => {
    expect(ageFromDob('2025-10-06', '2026-10-05')).toBe('11 months');
    expect(ageFromDob('2025-10-06', '2026-10-06')).toBe('1 year');
  });
});
