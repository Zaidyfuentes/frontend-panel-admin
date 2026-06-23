import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  template: `
    <header class="bg-white border-b border-gray-100 sticky top-0 z-50" style="box-shadow: 0 1px 8px 0 rgba(0,0,0,.06);">
      <div class="h-14 flex items-center justify-between px-5">

        <!-- Marca -->
        <div class="flex items-center gap-2.5 select-none">
          <div class="flex items-center justify-center rounded-lg flex-shrink-0" style="width:30px;height:30px;background:#39A900;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
            </svg>
          </div>
          <span class="font-bold text-base tracking-wide leading-none" style="color:#007832;">
            Panel de Administración
          </span>
        </div>

        <!-- Derecha: íconos + usuario -->
        <div class="flex items-center gap-1">

          <!-- Notificaciones -->
          <button
            type="button"
            (click)="toggleNotificaciones($event)"
            class="relative p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            title="Notificaciones"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            @if (notifCount() > 0) {
              <span class="absolute top-1 right-1 flex items-center justify-center rounded-full text-white text-[9px] font-bold leading-none"
                style="width:16px;height:16px;background:#dc2626;">
                {{ notifCount() > 9 ? '9+' : notifCount() }}
              </span>
            }
          </button>

          <!-- Panel de notificaciones (dropdown) -->
          @if (mostrarNotificaciones()) {
            <div class="absolute right-16 top-14 z-[200] w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden" (click)="$event.stopPropagation()">
              <div class="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <span class="text-sm font-semibold text-gray-800">Notificaciones</span>
                @if (notifCount() > 0) {
                  <button type="button" (click)="marcarTodasLeidas()"
                    class="text-xs font-semibold hover:underline" style="color:#39A900;">
                    Marcar todas como leídas
                  </button>
                }
              </div>
              @if (notificaciones().length === 0) {
                <div class="px-4 py-8 text-center text-sm text-gray-400">
                  Sin notificaciones nuevas
                </div>
              } @else {
                <ul class="divide-y divide-gray-50 max-h-72 overflow-y-auto">
                  @for (n of notificaciones(); track n.id) {
                    <li class="px-4 py-3 flex gap-3 hover:bg-gray-50 transition-colors"
                      [class.opacity-60]="n.leida">
                      <span class="mt-0.5 flex-shrink-0 w-2 h-2 rounded-full mt-1.5"
                        [style.background]="n.leida ? '#cbd5e1' : '#39A900'"></span>
                      <div class="min-w-0">
                        <p class="text-sm font-medium text-gray-800 leading-snug">{{ n.titulo }}</p>
                        <p class="text-xs text-gray-400 mt-0.5">{{ n.tiempo }}</p>
                      </div>
                    </li>
                  }
                </ul>
              }
            </div>
          }

          <!-- Divider -->
          <div class="w-px h-6 bg-gray-200 mx-2"></div>

          <!-- Info usuario -->
          <div class="flex items-center gap-2.5">
            <div class="text-right hidden sm:block">
              <p class="text-sm font-semibold text-gray-800 leading-tight">{{ userCorreo() }}</p>
              <p class="text-[11px] text-gray-400 leading-tight mt-0.5">Administrador</p>
            </div>
            <div
              class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 select-none"
              style="background: rgba(0,120,50,0.1); color:#007832; border:2px solid rgba(0,120,50,0.2);"
            >
              {{ userInitials() }}
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
})
export class TopbarComponent {
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;
  readonly userCorreo = computed(() => this.currentUser()?.correo ?? 'Usuario');
  readonly userInitials = computed(() => {
    const correo = this.currentUser()?.correo ?? 'U';
    const nombre = correo.split('@')[0];
    return nombre.slice(0, 2).toUpperCase();
  });

  readonly mostrarNotificaciones = signal(false);

  readonly notificaciones = signal([
    { id: 1, titulo: 'Nuevo tenant registrado: Huila', tiempo: 'Hace 5 min', leida: false },
    { id: 2, titulo: 'Tenant "Bogotá" fue desactivado', tiempo: 'Hace 1 hora', leida: false },
    { id: 3, titulo: 'Usuario root creado exitosamente', tiempo: 'Hace 3 horas', leida: true },
  ]);

  readonly notifCount = computed(() =>
    this.notificaciones().filter((n) => !n.leida).length
  );

  @HostListener('document:click')
  onDocumentClick(): void {
    this.mostrarNotificaciones.set(false);
  }

  toggleNotificaciones(event: Event): void {
    event.stopPropagation();
    this.mostrarNotificaciones.update((v) => !v);
  }

  marcarTodasLeidas(): void {
    this.notificaciones.update((lista) =>
      lista.map((n) => ({ ...n, leida: true }))
    );
  }
}
