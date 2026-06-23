import { Component, Input, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside
      class="h-screen flex flex-col bg-white border-r border-gray-100 transition-all duration-300 ease-in-out select-none"
      [class.w-56]="open"
      [class.w-16]="!open"
      style="box-shadow: 1px 0 10px 0 rgba(0,0,0,.04);"
    >
      <!-- Encabezado de sección -->
      <div class="px-3 py-4 border-b border-gray-100">
        @if (open) {
          <p class="nav-section-label mt-0">Panel Admin SENA</p>
        }
      </div>

      <!-- Navegación -->
      <nav class="flex-1 px-2 py-2 space-y-4" [class.overflow-y-auto]="open">
        <div>
          <a
            routerLink="/dashboard"
            routerLinkActive="nav-link-active"
            class="nav-link"
            [class.justify-center]="!open"
          >
            <span class="flex-shrink-0" style="width:18px;height:18px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
              </svg>
            </span>

            @if (open) {
              <span>Dashboard</span>
            } @else {
              <span class="nav-tooltip">Dashboard</span>
            }
          </a>
        </div>

        <!-- Gestión de Centros -->
        <div>
          @if (open) {
            <p class="nav-section-label">Gestión de Centros</p>
          }

          <a routerLink="/tenants" routerLinkActive="nav-link-active"
            class="nav-link" [class.justify-center]="!open">
            <span class="flex-shrink-0" style="width:18px;height:18px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
              </svg>
            </span>
            @if (open) { <span>Centros de Formación</span> } @else { <span class="nav-tooltip">Centros de Formación</span> }
          </a>

          <a routerLink="/root-users" routerLinkActive="nav-link-active"
            class="nav-link" [class.justify-center]="!open">
            <span class="flex-shrink-0" style="width:18px;height:18px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </span>
            @if (open) { <span>Usuarios Root</span> } @else { <span class="nav-tooltip">Usuarios Root</span> }
          </a>
        </div>

        <!-- Gestión de Dominios -->
        <div>
          @if (open) {
            <p class="nav-section-label">Infraestructura</p>
          }

          <a routerLink="/dominios" routerLinkActive="nav-link-active"
            class="nav-link" [class.justify-center]="!open">
            <span class="flex-shrink-0" style="width:18px;height:18px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
              </svg>
            </span>
            @if (open) { <span>Gestión de Dominios</span> } @else { <span class="nav-tooltip">Dominios</span> }
          </a>
        </div>

        <!-- Monitoreo -->
        <div>
          @if (open) {
            <p class="nav-section-label">Monitoreo</p>
          }

          <a routerLink="/audit-log" routerLinkActive="nav-link-active"
            class="nav-link" [class.justify-center]="!open">
            <span class="flex-shrink-0" style="width:18px;height:18px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 8h6m-6 4h6" />
              </svg>
            </span>
            @if (open) { <span>Auditoría Global</span> } @else { <span class="nav-tooltip">Auditoría Global</span> }
          </a>
        </div>
      </nav>

      <!-- Pie -->
      <div class="px-2 pt-2 pb-3 border-t border-gray-100 space-y-2">
        <!-- Botón configuración -->
        <a
          routerLink="/settings"
          routerLinkActive="nav-link-active"
          class="nav-link"
          [class.justify-center]="!open"
        >
          <span class="flex-shrink-0" style="width:18px;height:18px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </span>
          @if (open) {
            <span>Configuración</span>
          } @else {
            <span class="nav-tooltip">Configuración</span>
          }
        </a>

        <!-- Botón cerrar sesión -->
        <button
          type="button"
          (click)="cerrarSesion()"
          class="nav-link w-full text-left"
          [class.justify-center]="!open"
          style="color:#dc2626; border-left-color: transparent;"
          onmouseover="this.style.background='#fef2f2'"
          onmouseout="this.style.background=''"
        >
          <span class="flex-shrink-0" style="width:18px;height:18px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </span>
          @if (open) {
            <span class="text-xs font-semibold">Cerrar sesión</span>
          } @else {
            <span class="nav-tooltip">Cerrar sesión</span>
          }
        </button>

        <div class="nav-version" [class.hidden]="!open">
          MASTER_DB
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .nav-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 10px 9px 11px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 500;
      color: #2B2F38;
      text-decoration: none;
      cursor: pointer;
      transition: background .15s, color .15s;
      border-left: 3px solid transparent;
    }
    .nav-link:hover {
      background: #f8fafc;
      color: #1e293b;
    }
    .nav-link-active {
      background: rgba(0, 120, 50, .08);
      color: #007832;
      border-left-color: #007832;
      font-weight: 600;
    }
    .nav-section-label {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .09em;
      text-transform: uppercase;
      color: #656E85;
      padding: 0 13px;
      margin: 0;
    }
    .nav-tooltip {
      position: absolute;
      left: calc(100% + 10px);
      top: 50%;
      transform: translateY(-50%);
      background: #1e293b;
      color: #fff;
      font-size: 12px;
      font-weight: 500;
      padding: 5px 10px;
      border-radius: 7px;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity .15s;
      z-index: 9999;
      box-shadow: 0 4px 12px rgba(0,0,0,.15);
    }
    .nav-tooltip::before {
      content: '';
      position: absolute;
      right: 100%;
      top: 50%;
      transform: translateY(-50%);
      border: 5px solid transparent;
      border-right-color: #1e293b;
    }
    .nav-link:hover .nav-tooltip { opacity: 1; }
    .nav-version {
      font-size: 10px;
      color: #cbd5e1;
      font-weight: 600;
      letter-spacing: .06em;
      text-align: center;
    }
  `],
})
export class SidebarComponent {
  private readonly authService = inject(AuthService);
  @Input() open = false;

  cerrarSesion(): void {
    this.authService.logout();
  }
}
