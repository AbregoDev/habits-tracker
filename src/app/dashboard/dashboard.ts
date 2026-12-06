import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MessageService } from 'primeng/api';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { finalize, tap } from 'rxjs';
import { RecordsService, TrackerRecord } from '../records/records.service';

@Component({
  selector: 'trk-dashboard',
  imports: [DatePipe, SkeletonModule, TableModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  private readonly recordsService = inject(RecordsService);
  private readonly messageService = inject(MessageService);

  readonly records = signal<TrackerRecord[]>([]);
  readonly loading = signal(true);
  readonly failed = signal(false);
  readonly skeletonRows = [0, 1, 2];

  constructor() {
    this.recordsService
      .getAll()
      .pipe(
        takeUntilDestroyed(),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (records) => this.records.set(records),
        error: () => {
          this.failed.set(true);
          this.messageService.add({
            severity: 'error',
            summary: 'Could not fetch records',
            detail: 'Please check your connection and try again.',
          });
        },
      });
  }
}
