import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TenantService } from '../../../core/services/tenant.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-tenant-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
  <div class="max-w-3x1 mx-auto  rounded-3xl p-8">
    <div class="mb-6 mx-auto text-center">
      <nav class="flex items-center  justify-center gap-1.5 text-xs text-gray-400 mb-2">
        <a routerLink="/tenants" class="hover:text-[#007832] transition-colors">Centros de Formación</a>
        <span>/</span>
        <span class="text-gray-600 font-medium">{{ modoEdicion() ? 'Editar' : 'Nuevo' }}</span>
      </nav>
      <h1 class="text-xl font-bold text-gray-900">{{ modoEdicion() ? 'Editar Tenant' : 'Nuevo Tenant' }}</h1>
    </div>

    @if (cargando()) {
      <div class="flex flex-col items-center justify-center py-16">
        <svg class="animate-spin" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#39A900" stroke-width="3">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
          <path d="M12 2a10 10 0 0 1 10 10" />
        </svg>
        <p class="text-sm text-gray-400 mt-3">Cargando información del tenant...</p>
      </div>
    } @else {
      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="space-y-5 max-w-3xl mx-auto">

        <!-- Datos generales -->
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 flex items-center gap-2 font-semibold text-sm text-gray-800">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#39A900" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
            </svg>
            Datos generales
          </div>
          <div class="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="md:col-span-1">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Nombre del Centro <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                formControlName="nombre"
                placeholder="Centro Agropecuario Yamboró"
                (input)="onNombreChange()"
                class="w-full text-sm rounded-xl border outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
                [class.border-red-400]="form.controls.nombre.invalid && form.controls.nombre.touched"
                [class.border-gray-200]="!(form.controls.nombre.invalid && form.controls.nombre.touched)"
              />
              @if (form.controls.nombre.invalid && form.controls.nombre.touched) {
                <p class="mt-1 text-xs text-red-500">El nombre es obligatorio (máx. 200 caracteres).</p>
              }
            </div>

            <div>
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Slug <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                formControlName="slug"
                placeholder="huila"
                class="w-full text-sm rounded-xl border outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
                [class.border-red-400]="form.controls.slug.invalid && form.controls.slug.touched"
                [class.border-gray-200]="!(form.controls.slug.invalid && form.controls.slug.touched)"
              />
              @if (form.controls.slug.invalid && form.controls.slug.touched) {
                <p class="mt-1 text-xs text-red-500">Solo minúsculas, números y guiones (ej: "huila").</p>
              } @else {
                <p class="mt-1 text-xs text-gray-400">Identificador único del subdominio.</p>
              }
            </div>

            @if (modoEdicion()) {
              <div>
                <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Estado</label>
                <select
                  formControlName="estado"
                  class="w-full text-sm rounded-xl border border-gray-200 outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900] bg-white"
                >
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                </select>
              </div>
            }

            <div class="md:col-span-2">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Dominio <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                formControlName="dominio"
                placeholder="huila.sistema.com"
                class="w-full text-sm rounded-xl border outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
                [class.border-red-400]="form.controls.dominio.invalid && form.controls.dominio.touched"
                [class.border-gray-200]="!(form.controls.dominio.invalid && form.controls.dominio.touched)"
              />
              @if (form.controls.dominio.invalid && form.controls.dominio.touched) {
                <p class="mt-1 text-xs text-red-500">El dominio es obligatorio.</p>
              }
            </div>
          </div>
        </div>

        <!-- Base de datos ERP -->
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 flex items-center gap-2 font-semibold text-sm text-gray-800">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00304D" stroke-width="2">
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path stroke-linecap="round" d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
            </svg>
            Base de datos ERP
          </div>
          <div class="p-5 grid grid-cols-1 md:grid-cols-6 gap-4">
            <div class="md:col-span-3">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Nombre de la BD <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                formControlName="erpDbName"
                placeholder="erp_huila"
                class="w-full text-sm rounded-xl border outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
                [class.border-red-400]="form.controls.erpDbName.invalid && form.controls.erpDbName.touched"
                [class.border-gray-200]="!(form.controls.erpDbName.invalid && form.controls.erpDbName.touched)"
              />
              @if (form.controls.erpDbName.invalid && form.controls.erpDbName.touched) {
                <p class="mt-1 text-xs text-red-500">El nombre de la BD ERP es obligatorio.</p>
              }
            </div>

            <div class="md:col-span-2">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Host</label>
              <input
                type="text"
                formControlName="erpDbHost"
                placeholder="Vacío = mismo host"
                class="w-full text-sm rounded-xl border border-gray-200 outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
              />
              <p class="mt-1 text-xs text-gray-400">Vacío usa el host por defecto.</p>
            </div>

            <div class="md:col-span-1">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Puerto</label>
              <input
                type="number"
                formControlName="erpDbPort"
                class="w-full text-sm rounded-xl border outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
                [class.border-red-400]="form.controls.erpDbPort.invalid && form.controls.erpDbPort.touched"
                [class.border-gray-200]="!(form.controls.erpDbPort.invalid && form.controls.erpDbPort.touched)"
              />
            </div>
          </div>
        </div>

        <!-- Base de datos EPSAS -->
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 flex items-center gap-2 font-semibold text-sm text-gray-800">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71277A" stroke-width="2">
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path stroke-linecap="round" d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
              <path stroke-linecap="round" d="M8 9.5l2 2-2 2" />
            </svg>
            Base de datos EPSAS
          </div>
          <div class="p-5 grid grid-cols-1 md:grid-cols-6 gap-4">
            <div class="md:col-span-3">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Nombre de la BD <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                formControlName="epsasDbName"
                placeholder="epsas_huila"
                class="w-full text-sm rounded-xl border outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
                [class.border-red-400]="form.controls.epsasDbName.invalid && form.controls.epsasDbName.touched"
                [class.border-gray-200]="!(form.controls.epsasDbName.invalid && form.controls.epsasDbName.touched)"
              />
              @if (form.controls.epsasDbName.invalid && form.controls.epsasDbName.touched) {
                <p class="mt-1 text-xs text-red-500">El nombre de la BD EPSAS es obligatorio.</p>
              }
            </div>

            <div class="md:col-span-2">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Host</label>
              <input
                type="text"
                formControlName="epsasDbHost"
                placeholder="Vacío = mismo host"
                class="w-full text-sm rounded-xl border border-gray-200 outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
              />
            </div>

            <div class="md:col-span-1">
              <label class="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">Puerto</label>
              <input
                type="number"
                formControlName="epsasDbPort"
                class="w-full text-sm rounded-xl border outline-none px-3.5 py-2.5 transition-colors focus:border-[#39A900]"
                [class.border-red-400]="form.controls.epsasDbPort.invalid && form.controls.epsasDbPort.touched"
                [class.border-gray-200]="!(form.controls.epsasDbPort.invalid && form.controls.epsasDbPort.touched)"
              />
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 pb-4">
          <button
            type="button"
            (click)="cancelar()"
            [disabled]="guardando()"
            class="text-sm font-semibold px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            [disabled]="guardando()"
            class="flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            style="background:#39A900;"
          >
            @if (guardando()) {
              <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <circle cx="12" cy="12" r="10" stroke-opacity="0.3"/>
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
            }
            {{ guardando() ? 'Guardando...' : (modoEdicion() ? 'Guardar cambios' : 'Crear Tenant') }}
          </button>
        </div>
      </form>
    }
    </div>
  `,
})
export class TenantFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly tenantService = inject(TenantService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly modoEdicion = signal(false);
  readonly tenantId = signal<string | null>(null);
  readonly cargando = signal(false);
  readonly guardando = signal(false);

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(200)]],
    slug: [
      '',
      [Validators.required, Validators.maxLength(100), Validators.pattern(/^[a-z0-9-]+$/)],
    ],
    dominio: ['', [Validators.required, Validators.maxLength(200)]],
    estado: ['activo' as 'activo' | 'inactivo', [Validators.required]],
    erpDbName: ['', [Validators.required, Validators.maxLength(200)]],
    erpDbHost: [''],
    erpDbPort: [5432, [Validators.required, Validators.min(1), Validators.max(65535)]],
    epsasDbName: ['', [Validators.required, Validators.maxLength(200)]],
    epsasDbHost: [''],
    epsasDbPort: [5432, [Validators.required, Validators.min(1), Validators.max(65535)]],
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicion.set(true);
      this.tenantId.set(id);
      this.cargarTenant(id);
    }
  }

  /** Genera el slug automáticamente a partir del nombre, solo en modo creación. */
  onNombreChange(): void {
    if (this.modoEdicion()) return;

    const nombre = this.form.controls.nombre.value;
    const slugGenerado = nombre
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // quita acentos
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    this.form.controls.slug.setValue(slugGenerado);
  }

  private cargarTenant(id: string): void {
    this.cargando.set(true);
    this.tenantService.obtenerPorId(id).subscribe({
      next: (tenant) => {
        this.form.patchValue({
          nombre: tenant.nombre,
          slug: tenant.slug,
          dominio: tenant.dominio,
          estado: tenant.estado,
          erpDbName: tenant.erpDbName,
          erpDbHost: tenant.erpDbHost ?? '',
          erpDbPort: tenant.erpDbPort,
          epsasDbName: tenant.epsasDbName,
          epsasDbHost: tenant.epsasDbHost ?? '',
          epsasDbPort: tenant.epsasDbPort,
        });
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.toastService.error('No se pudo cargar el tenant solicitado.');
        this.router.navigate(['/tenants']);
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastService.error('Revisa los campos marcados en rojo.');
      return;
    }

    this.guardando.set(true);
    const valores = this.form.getRawValue();

    const payload = {
      ...valores,
      erpDbHost: valores.erpDbHost?.trim() ? valores.erpDbHost.trim() : null,
      epsasDbHost: valores.epsasDbHost?.trim() ? valores.epsasDbHost.trim() : null,
    };

    const id = this.tenantId();

    const peticion = this.modoEdicion() && id
      ? this.tenantService.actualizar(id, payload)
      : this.tenantService.crear(payload);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.toastService.success(
          this.modoEdicion() ? 'Tenant actualizado correctamente.' : 'Tenant creado correctamente.',
        );
        this.router.navigate(['/tenants']);
      },
      error: (err) => {
        this.guardando.set(false);
        const mensaje = err?.error?.message ?? 'Ocurrió un error al guardar el tenant.';
        this.toastService.error(mensaje);
      },
    });
  }

  cancelar(): void {
    this.router.navigate(['/tenants']);
  }
}
