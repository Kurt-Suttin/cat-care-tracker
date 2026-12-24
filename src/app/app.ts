import { Component, OnDestroy, signal } from '@angular/core';
import { CATS, Cat, HistoryItem } from './data/cats';
import { ageFromDob, countdown, formatDate, todayInChicago } from './utils/dates';

type SortKey = 'date' | 'type' | 'name' | 'status';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnDestroy {
  protected readonly cats = CATS;
  protected readonly today = signal(todayInChicago());
  protected readonly formatDate = formatDate;
  protected readonly ageFromDob = ageFromDob;
  private readonly sorts = new Map<string, { key: SortKey; direction: 'asc' | 'desc' }>();

  private readonly refreshInterval = setInterval(() => {
    this.today.set(todayInChicago());
  }, 60 * 60 * 1000);

  protected get upcoming() {
    const today = this.today();
    return this.cats
      .flatMap((cat) =>
        cat.history
          .filter((item): item is HistoryItem & { nextDue: string } => !!item.nextDue)
          .map((item) => ({ cat, item, ...countdown(item.nextDue, today) })),
      )
      .sort((a, b) => a.item.nextDue.localeCompare(b.item.nextDue));
  }

  protected get confirmations() {
    return this.cats.flatMap((cat) =>
      cat.history
        .filter(
          (item) =>
            (item.status === 'Active' &&
              !cat.history.some(
                (later) =>
                  later.type === item.type && later.name === item.name && later.date > item.date,
              )) ||
            (item.type === 'note' && item.status === 'Open'),
        )
        .map((item) => ({ cat, item })),
    );
  }

  protected sortedHistory(cat: Cat): HistoryItem[] {
    const sort = this.getSort(cat.name);
    const direction = sort.direction === 'asc' ? 1 : -1;
    return [...cat.history].sort(
      (a, b) =>
        direction * a[sort.key].localeCompare(b[sort.key]) ||
        b.date.localeCompare(a.date),
    );
  }

  private getSort(catName: string): { key: SortKey; direction: 'asc' | 'desc' } {
    return this.sorts.get(catName) ?? { key: 'date', direction: 'desc' };
  }

  protected sortBy(catName: string, key: SortKey): void {
    const current = this.getSort(catName);
    const direction =
      current.key === key ? (current.direction === 'asc' ? 'desc' : 'asc') : key === 'date' ? 'desc' : 'asc';
    this.sorts.set(catName, { key, direction });
  }

  protected sortLabel(catName: string, key: SortKey): string {
    const sort = this.getSort(catName);
    return sort.key === key ? (sort.direction === 'asc' ? ' ↑' : ' ↓') : '';
  }

  protected ariaSort(catName: string, key: SortKey): 'ascending' | 'descending' | 'none' {
    const sort = this.getSort(catName);
    return sort.key !== key ? 'none' : sort.direction === 'asc' ? 'ascending' : 'descending';
  }

  ngOnDestroy(): void {
    clearInterval(this.refreshInterval);
  }
}
