import { Component, OnDestroy, signal } from '@angular/core';
import { CATS, Cat, HistoryItem } from './data/cats';
import { ageFromDob, countdown, formatDate, nextBirthday, todayInChicago } from './utils/dates';

type SortKey = 'date' | 'type' | 'name' | 'status';
type HistoryFilter = 'all' | HistoryItem['type'];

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
  protected readonly nextBirthday = nextBirthday;
  protected readonly filters: { value: HistoryFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'vaccine', label: 'Vaccines' },
    { value: 'test', label: 'Tests' },
    { value: 'treatment', label: 'Treatments' },
    { value: 'weight', label: 'Weight' },
    { value: 'note', label: 'Notes' },
  ];
  private readonly sorts = new Map<string, { key: SortKey; direction: 'asc' | 'desc' }>();
  private readonly historyFilters = new Map<string, HistoryFilter>();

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

  protected latestWeight(cat: Cat): HistoryItem | undefined {
    return cat.history
      .filter((item) => item.type === 'weight')
      .sort((a, b) => b.date.localeCompare(a.date))[0];
  }

  protected selectedFilter(catName: string): HistoryFilter {
    return this.historyFilters.get(catName) ?? 'all';
  }

  protected filterHistory(catName: string, filter: HistoryFilter): void {
    this.historyFilters.set(catName, filter);
  }

  protected sortedHistory(cat: Cat): HistoryItem[] {
    const sort = this.getSort(cat.name);
    const direction = sort.direction === 'asc' ? 1 : -1;
    const filter = this.selectedFilter(cat.name);
    return cat.history.filter((item) => filter === 'all' || item.type === filter).sort(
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
