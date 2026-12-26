import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ToastComponent } from './components/toast.component';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  const error = { severity: 'error', summary: 'Erreur', detail: 'Détail' } as const;
  const success = { severity: 'success', summary: 'Envoyé', detail: 'OK' } as const;

  it('should display a toast then remove it after the delay', fakeAsync(() => {
    const fixture = TestBed.createComponent(ToastComponent);
    const element = fixture.nativeElement as HTMLElement;
    TestBed.inject(ToastService).add(error);
    fixture.detectChanges();
    expect(element.querySelector('[role="alert"]')?.textContent).toContain('Détail');

    tick(ToastService.DURATION_MS);
    fixture.detectChanges();
    expect(element.querySelector('.toast')).toBeNull();
  }));

  it('should close only the clicked toast', fakeAsync(() => {
    const fixture = TestBed.createComponent(ToastComponent);
    const element = fixture.nativeElement as HTMLElement;
    const service = TestBed.inject(ToastService);
    service.add(error);
    service.add(success);
    fixture.detectChanges();

    element.querySelector<HTMLButtonElement>('.toast-close')!.click();
    expect(service.toasts().map(toast => toast.severity)).toEqual(['success']);
    tick(ToastService.DURATION_MS);
  }));
});
