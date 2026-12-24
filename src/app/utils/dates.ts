const DAY_MS = 24 * 60 * 60 * 1000;
const chicagoDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function todayInChicago(now = new Date()): string {
  const parts = chicagoDate.formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)!.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function utcTimestamp(date: string): number {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

export function countdown(dueDate: string, today = todayInChicago()): {
  days: number;
  color: 'red' | 'amber' | 'green';
  label: string;
} {
  const days = (utcTimestamp(dueDate) - utcTimestamp(today)) / DAY_MS;
  const color = days < 0 ? 'red' : days <= 30 ? 'amber' : 'green';
  const label = days < 0
    ? `${Math.abs(days)} ${days === -1 ? 'day' : 'days'} overdue`
    : days === 0
      ? 'Due today'
      : `${days} ${days === 1 ? 'day' : 'days'} remaining`;
  return { days, color, label };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(utcTimestamp(date));
}

export function ageFromDob(dob: string, today = todayInChicago()): string {
  const [birthYear, birthMonth, birthDay] = dob.split('-').map(Number);
  const [year, month, day] = today.split('-').map(Number);
  let months = (year - birthYear) * 12 + month - birthMonth;
  if (day < birthDay) months--;
  if (months < 0) return 'Not born yet';
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (remainingMonths || !years) {
    parts.push(`${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`);
  }
  return parts.join(', ');
}

export function nextBirthday(dob: string, today = todayInChicago()): {
  date: string;
  days: number;
  label: string;
} {
  const [, birthMonth, birthDay] = dob.split('-').map(Number);
  const birthdayIn = (year: number) => {
    const lastDay = new Date(Date.UTC(year, birthMonth, 0)).getUTCDate();
    const day = Math.min(birthDay, lastDay);
    return `${year}-${String(birthMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };
  const year = Number(today.slice(0, 4));
  let date = birthdayIn(year);
  if (date < today) date = birthdayIn(year + 1);
  const { days } = countdown(date, today);
  return {
    date,
    days,
    label: days === 0 ? 'Birthday today!' : `${days} ${days === 1 ? 'day' : 'days'} until birthday`,
  };
}
