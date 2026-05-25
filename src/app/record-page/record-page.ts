import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';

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
