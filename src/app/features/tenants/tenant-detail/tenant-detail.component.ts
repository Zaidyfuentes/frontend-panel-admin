import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TenantService } from '../../../core/services/tenant.service';
import { AuditLogService } from '../../../core/services/audit-log.service';
import { ToastService } from '../../../core/services/toast.service';
import { Tenant } from '../../../core/models/tenant.model';
import { AuditLog, ACCION_COLORES } from '../../../core/models/audit-log.model';
import { BadgeEstadoComponent } from '../../../shared/components/badge-estado/badge-estado.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-tenant-detail',
  standalone: true,
  imports: [RouterLink, DatePipe, BadgeEstadoComponent, LoadingSpinnerComponent],
  template: `
    <div class="mb-6">
      <nav class="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
        <a routerLink="/tenants" class="hover:text-[#007832] transition-colors">Centros de Formación</a>
        <span>/</span>
        <span class="text-gray-600 font-medium">{{ tenant()?.nombre ?? '...' }}</span>
      </nav>
    </div>

    @if (cargando()) {
      <app-loading-spinner mensaje="Cargando centro..." />
    } @else if (tenant(); as t) {
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div class="flex items-center gap-3">
          <h1 class="text-xl font-bold text-gray-900">{{ t.nombre }}</h1>
          <app-badge-estado [estado]="t.estado" />
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="toggleEstado()"
            [disabled]="actualizandoEstado()"
            class="text-sm font-semibold px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {{ t.estado === 'activo' ? 'Desactivar' : 'Activar' }}
          </button>
          <button
            type="button"
            (click)="editar()"
            class="text-sm font-semibold px-4 py-2.5 rounded-xl text-white transition-opacity hover:opacity-90"
            style="background:#39A900;"
          >
            Editar
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4">
        <!-- Datos generales -->
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 font-semibold text-sm text-gray-800">
            Información general
          </div>
          <div class="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">Slug</p>
              <code class="text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">{{ t.slug }}</code>
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">Dominio</p>
              <p class="text-gray-700">{{ t.dominio }}</p>
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">Creado</p>
              <p class="text-gray-700">{{ t.creadoEn | date: 'medium' }}</p>
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">Actualizado</p>
              <p class="text-gray-700">{{ t.actualizadoEn | date: 'medium' }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Últimos logs -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-4">
        <div class="px-5 py-3.5 border-b border-gray-100 font-semibold text-sm text-gray-800">
          Últimos registros de auditoría
        </div>

        @if (logs().length === 0) {
          <div class="flex flex-col items-center justify-center py-10 text-gray-400">
            <p class="text-sm">Sin actividad registrada para este tenant.</p>
          </div>
        } @else {
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="text-left text-gray-500 border-b border-gray-100" style="background:#fafbfc;">
                  <th class="px-5 py-2.5 font-semibold">Fecha</th>
                  <th class="px-5 py-2.5 font-semibold">Usuario</th>
                  <th class="px-5 py-2.5 font-semibold">Acción</th>
                  <th class="px-5 py-2.5 font-semibold">Módulo</th>
                  <th class="px-5 py-2.5 font-semibold">Descripción</th>
                </tr>
              </thead>
              <tbody>
                @for (log of logs(); track log.id) {
                  <tr class="border-b border-gray-50">
                    <td class="px-5 py-2.5 text-gray-500 whitespace-nowrap">{{ log.fecha | date: 'short' }}</td>
                    <td class="px-5 py-2.5 text-gray-700">{{ log.usuario }}</td>
                    <td class="px-5 py-2.5">
                      <span class="text-xs font-semibold px-2 py-0.5 rounded-full" [class]="accionColores[log.accion]">
                        {{ log.accion }}
                      </span>
                    </td>
                    <td class="px-5 py-2.5 text-gray-500">{{ log.modulo }}</td>
                    <td class="px-5 py-2.5 text-gray-500">{{ log.descripcion ?? '—' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    }
  `,
})
export class TenantDetailComponent {
  private readonly tenantService = inject(TenantService);
  private readonly auditLogService = inject(AuditLogService);
  private readonly toastService = inject(ToastService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly accionColores = ACCION_COLORES;
  readonly cargando = signal(true);
  readonly tenant = signal<Tenant | null>(null);
  readonly logs = signal<AuditLog[]>([]);
  readonly actualizandoEstado = signal(false);

  constructor() {
    this.cargarTenant();
  }

  private cargarTenant(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/tenants']);
      return;
    }

    this.tenantService.obtenerPorId(id).subscribe({
      next: (tenant) => {
        this.tenant.set(tenant);
        this.cargando.set(false);
        this.auditLogService.obtenerLogs({ tenantId: id }).subscribe({
          next: (logs) => this.logs.set(logs.slice(0, 10)),
        });
      },
      error: () => {
        this.cargando.set(false);
        this.toastService.error('No se pudo cargar el centro solicitado.');
        this.router.navigate(['/tenants']);
      },
    });
  }

  toggleEstado(): void {
    const tenant = this.tenant();
    if (!tenant) return;

    const nuevoEstado = tenant.estado === 'activo' ? 'inactivo' : 'activo';
    this.actualizandoEstado.set(true);

    this.tenantService.toggleEstado(tenant.id, nuevoEstado).subscribe({
      next: (actualizado) => {
        this.tenant.set(actualizado);
        this.actualizandoEstado.set(false);
        this.toastService.success(`Tenant ${nuevoEstado === 'activo' ? 'activado' : 'desactivado'} correctamente.`);
      },
      error: () => {
        this.actualizandoEstado.set(false);
        this.toastService.error('No se pudo cambiar el estado del tenant.');
      },
    });
  }

  editar(): void {
    const tenant = this.tenant();
    if (!tenant) return;
    this.router.navigate(['/tenants', tenant.id, 'editar']);
  }
}
