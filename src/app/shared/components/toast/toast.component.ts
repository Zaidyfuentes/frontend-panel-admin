import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed top-4 right-4 z-[1080] flex flex-col gap-2" style="width: min(360px, calc(100vw - 2rem));">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="flex items-start gap-3 rounded-xl px-4 py-3 text-sm font-medium shadow-lg animate-[fadeIn_.15s_ease-out]"
          [class.text-white]="toast.type !== 'warning'"
          [class.text-gray-900]="toast.type === 'warning'"
          [style.background]="bgColor(toast.type)"
        >
          <span class="flex-shrink-0 mt-0.5">
            @switch (toast.type) {
              @case ('success') {
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              }
              @case ('error') {
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              }
              @case ('warning') {
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a1.5 1.5 0 001.29 2.25h17.78A1.5 1.5 0 0022.18 18L13.71 3.86a1.5 1.5 0 00-2.42 0z" />
                </svg>
              }
              @default {
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <path stroke-linecap="round" d="M12 16v-4m0-4h.01" />
                </svg>
              }
            }
          </span>
          <span class="flex-1">{{ toast.text }}</span>
          <button type="button" (click)="toastService.dismiss(toast.id)" class="flex-shrink-0 opacity-70 hover:opacity-100">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  readonly toastService = inject(ToastService);

  bgColor(tipo: string): string {
    switch (tipo) {
      case 'success':
        return '#39A900';
      case 'error':
        return '#dc2626';
      case 'warning':
        return '#FDC300';
      default:
        return '#00304D';
    }
  }
}
