import { Component, ChangeDetectionStrategy, signal, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { finalize, map } from 'rxjs';
import { RecordsService } from '../records/records.service';

const ITEM_EMOJI: Record<string, string> = {
  cigarettes: '🚬',
  drinks: '🍺',
  coffee: '☕',
};

@Component({
  selector: 'trk-record-page',
  imports: [ReactiveFormsModule, ButtonModule, DatePickerModule],
  templateUrl: './record-page.html',
  styleUrl: './record-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecordPage {
  private readonly route = inject(ActivatedRoute);
  private readonly recordsService = inject(RecordsService);
  private readonly messageService = inject(MessageService);

  private readonly initialDateTime = new Date();

  readonly activity = toSignal(this.route.paramMap.pipe(map(p => p.get('item') ?? '')), {
    initialValue: '',
  });
  readonly emoji = computed(() => ITEM_EMOJI[this.activity()] ?? '❓');

  readonly count = signal(0);
  readonly saving = signal(false);
  readonly dateControl = new FormControl(new Date(this.initialDateTime), { nonNullable: true });
  readonly timeControl = new FormControl(new Date(this.initialDateTime), { nonNullable: true });
  readonly selectedDate = toSignal(this.dateControl.valueChanges, {
    initialValue: this.dateControl.value,
  });
  readonly selectedTime = toSignal(this.timeControl.valueChanges, {
    initialValue: this.timeControl.value,
  });
  readonly maxDate = new Date(
    this.initialDateTime.getFullYear(),
    this.initialDateTime.getMonth(),
    this.initialDateTime.getDate(),
    23,
    59,
    59,
    999,
  );
  readonly canRegister = computed(
    () =>
      this.count() > 0 &&
      !!this.activity() &&
      !!this.selectedDate() &&
      !!this.selectedTime() &&
      !this.saving(),
  );

  increment(): void {
    this.count.update(v => v + 1);
  }

  decrement(): void {
    this.count.update(v => Math.max(0, v - 1));
  }

  register(): void {
    if (!this.canRegister()) return;

    const quantity = this.count();
    const activity = this.activity();
    const date = this.selectedDate();
    const time = this.selectedTime();
    const eventTimestamp = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      time.getHours(),
      time.getMinutes(),
    ).toISOString();

    this.saving.set(true);
    this.recordsService
      .create({ activity, quantity, eventTimestamp })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.count.set(0);
          this.messageService.add({
            severity: 'success',
            summary: 'Record saved',
            detail: `${quantity} × ${activity} registered.`,
          });
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Could not save record',
            detail: 'Please check your connection and try again.',
          });
        },
      });
  }
}
