import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'trk-empty-state',
  template: `
    <section class="empty-state" aria-live="polite">
      <h1>Nothing selected</h1>
      <p>Select an option in the menu.</p>
    </section>
  `,
  styles: `
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      text-align: center;
      color: #aaa;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyState {}
