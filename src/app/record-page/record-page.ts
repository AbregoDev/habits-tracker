import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';

export interface DayOption {
  value: string;
  label: string;
}

@Component({
  selector: 'trk-record-page',
  imports: [],
  templateUrl: './record-page.html',
  styleUrl: './record-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecordPage {
  count = signal(0);
  canRegister = computed(() => this.count() > 0);

  readonly dayOptions: DayOption[] = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'two-days-ago', label: 'Two days ago' },
    { value: 'three-days-ago', label: 'Three days ago' },
  ];

  selectedDay = signal('today');

  increment(): void {
    this.count.update(v => v + 1);
  }

  decrement(): void {
    this.count.update(v => Math.max(0, v - 1));
  }

  register(): void {
    if (!this.canRegister()) return;
    // TODO: handle registration
    this.count.set(0);
  }
}
