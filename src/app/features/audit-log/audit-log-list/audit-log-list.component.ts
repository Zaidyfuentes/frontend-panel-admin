import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditLogService } from '../../../core/services/audit-log.service';
import { TenantService } from '../../../core/services/tenant.service';
import { ToastService } from '../../../core/services/toast.service';
import { AuditAccion, AuditLog, ACCION_COLORES } from '../../../core/models/audit-log.model';
import { Tenant } from '../../../core/models/tenant.model';

const ACCIONES: AuditAccion[] = ['CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT'];

@Component({
  selector: 'app-audit-log-list',
  standalone: true,
  imports: [FormsModule, DatePipe],
  template: `
    <div class="mb-6">
      <h1 class="text-xl font-bold text-gray-900">Registro de Auditoría</h1>
      <p class="text-sm text-gray-500 mt-1">Historial de acciones realizadas en el sistema.</p>
    </div>

    <!-- Filtros -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Tenant</label>
          <select
            [ngModel]="filtroTenantId()"
            (ngModelChange)="filtroTenantId.set($event)"
            class="w-full text-sm rounded-xl border border-gray-200 outline-none px-3 py-2 transition-colors focus:border-[#39A900] bg-white"
          >
            <option value="">Todos</option>
            @for (tenant of tenants(); track tenant.id) {
              <option [value]="tenant.id">{{ tenant.nombre }}</option>
            }
          </select>
        </div>

        <div>
          <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Desde</label>
          <input
            type="date"
            [ngModel]="filtroDesde()"
            (ngModelChange)="filtroDesde.set($event)"
            class="w-full text-sm rounded-xl border border-gray-200 outline-none px-3 py-2 transition-colors focus:border-[#39A900]"
          />
        </div>

        <div>
          <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Hasta</label>
          <input
            type="date"
            [ngModel]="filtroHasta()"
            (ngModelChange)="filtroHasta.set($event)"
            class="w-full text-sm rounded-xl border border-gray-200 outline-none px-3 py-2 transition-colors focus:border-[#39A900]"
          />
        </div>

        <div>
          <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Acción</label>
          <select
            [ngModel]="filtroAccion()"
            (ngModelChange)="filtroAccion.set($event)"
            class="w-full text-sm rounded-xl border border-gray-200 outline-none px-3 py-2 transition-colors focus:border-[#39A900] bg-white"
          >
            <option value="">Todas</option>
            @for (accion of acciones; track accion) {
              <option [value]="accion">{{ accion }}</option>
            }
          </select>
        </div>

        <div class="flex gap-2">
          <button
            type="button"
            (click)="aplicarFiltros()"
            class="flex-1 text-sm font-semibold text-white px-4 py-2 rounded-xl transition-opacity hover:opacity-90"
            style="background:#39A900;"
          >
            Filtrar
          </button>
          <button
            type="button"
            (click)="limpiarFiltros()"
            class="text-sm font-semibold px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Limpiar
          </button>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      @if (cargando()) {
        <div class="flex flex-col items-center justify-center py-16">
          <svg class="animate-spin" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#39A900" stroke-width="3">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
            <path d="M12 2a10 10 0 0 1 10 10" />
          </svg>
          <p class="text-sm text-gray-400 mt-3">Cargando registros...</p>
        </div>
      } @else if (logs().length === 0) {
        <div class="flex flex-col items-center justify-center py-16 text-gray-400">
          <p class="text-sm">No hay registros de auditoría para los filtros seleccionados.</p>
        </div>
      } @else {
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-gray-500 border-b border-gray-100" style="background:#fafbfc;">
                <th class="px-5 py-3 font-semibold">Fecha</th>
                <th class="px-5 py-3 font-semibold">Tenant</th>
                <th class="px-5 py-3 font-semibold">Usuario</th>
                <th class="px-5 py-3 font-semibold">Acción</th>
                <th class="px-5 py-3 font-semibold">Módulo</th>
                <th class="px-5 py-3 font-semibold">Descripción</th>
              </tr>
            </thead>
            <tbody>
              @for (log of logs(); track log.id) {
                <tr class="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                  <td class="px-5 py-3 text-gray-500 whitespace-nowrap">{{ log.fecha | date: 'medium' }}</td>
                  <td class="px-5 py-3 text-gray-700">{{ log.tenantSlug ?? '—' }}</td>
                  <td class="px-5 py-3 text-gray-700">{{ log.usuario }}</td>
                  <td class="px-5 py-3">
                    <span class="text-xs font-semibold px-2 py-0.5 rounded-full" [class]="accionColores[log.accion]">
                      {{ log.accion }}
                    </span>
                  </td>
                  <td class="px-5 py-3 text-gray-500">{{ log.modulo }}</td>
                  <td class="px-5 py-3 text-gray-500">{{ log.descripcion ?? '—' }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AuditLogListComponent {
  private readonly auditLogService = inject(AuditLogService);
  private readonly tenantService = inject(TenantService);
  private readonly toastService = inject(ToastService);

  readonly acciones = ACCIONES;
  readonly accionColores = ACCION_COLORES;

  readonly logs = signal<AuditLog[]>([]);
  readonly tenants = signal<Tenant[]>([]);
  readonly cargando = signal(true);

  readonly filtroTenantId = signal('');
  readonly filtroDesde = signal('');
  readonly filtroHasta = signal('');
  readonly filtroAccion = signal<AuditAccion | ''>('');

  constructor() {
    this.tenantService.obtenerTodos().subscribe({
      next: (tenants) => this.tenants.set(tenants),
    });
    this.cargarLogs();
  }

  aplicarFiltros(): void {
    this.cargarLogs();
  }

  limpiarFiltros(): void {
    this.filtroTenantId.set('');
    this.filtroDesde.set('');
    this.filtroHasta.set('');
    this.filtroAccion.set('');
    this.cargarLogs();
  }

  private cargarLogs(): void {
    this.cargando.set(true);

    this.auditLogService
      .obtenerLogs({
        tenantId: this.filtroTenantId() || undefined,
        desde: this.filtroDesde() || undefined,
        hasta: this.filtroHasta() || undefined,
        accion: this.filtroAccion() || undefined,
      })
      .subscribe({
        next: (logs) => {
          this.logs.set(logs);
          this.cargando.set(false);
        },
        error: () => {
          this.cargando.set(false);
          this.toastService.error('No se pudieron cargar los registros de auditoría.');
        },
      });
  }
}
