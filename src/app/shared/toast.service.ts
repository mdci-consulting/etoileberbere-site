import { Injectable, signal } from '@angular/core';

export type ToastSeverity = 'success' | 'error';

export interface ToastMessage {
  severity: ToastSeverity;
  summary: string;
  detail: string;
}

export interface Toast extends ToastMessage {
  id: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  static readonly DURATION_MS = 5000;

  private readonly items = signal<Toast[]>([]);
  readonly toasts = this.items.asReadonly();
  private nextId = 0;

  add(message: ToastMessage): void {
    const id = this.nextId++;
    this.items.update(toasts => [...toasts, { ...message, id }]);
    setTimeout(() => this.remove(id), ToastService.DURATION_MS);
  }

  remove(id: number): void {
    this.items.update(toasts => toasts.filter(toast => toast.id !== id));
  }
}
