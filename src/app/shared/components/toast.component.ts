import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="toast-container" aria-live="polite">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast" [class.toast-error]="toast.severity === 'error'"
             [attr.role]="toast.severity === 'error' ? 'alert' : 'status'">
          <i class="pi" [class.pi-check]="toast.severity === 'success'"
             [class.pi-times-circle]="toast.severity === 'error'" aria-hidden="true"></i>
          <div class="toast-text">
            <strong>{{ toast.summary }}</strong>
            <span>{{ toast.detail }}</span>
          </div>
          <button type="button" class="toast-close" aria-label="Fermer la notification"
                  (click)="toastService.remove(toast.id)">
            <i class="pi pi-times" aria-hidden="true"></i>
          </button>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [`
    .toast-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1100;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      width: min(25rem, calc(100vw - 40px));
      pointer-events: none;
    }

    .toast {
      --toast-color: #15803d;
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 1rem;
      background: #f0fdf4;
      color: #1e293b;
      border: 1px solid var(--toast-color);
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      pointer-events: auto;
    }

    .toast-error {
      --toast-color: #dc2626;
      background: #fef2f2;
    }

    .toast > .pi {
      color: var(--toast-color);
      margin-top: 0.35rem;
    }

    .toast-text {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .toast-text strong {
      color: var(--toast-color);
    }

    .toast-close {
      padding: 0.25rem;
      background: none;
      border: none;
      color: inherit;
      cursor: pointer;
    }
  `]
})
export class ToastComponent {
  protected readonly toastService = inject(ToastService);
}
