export type EstadoTenant = 'activo' | 'inactivo';

/**
 * Refleja la entidad Tenant en MASTER_DB (backend NestJS).
 * No modificar nombres de campos: deben coincidir con el DTO del backend.
 */
export interface Tenant {
  id: string; // uuid
  nombre: string;
  slug: string;
  dominio: string;
  estado: EstadoTenant;
  erpDbName: string;
  erpDbHost: string | null;
  erpDbPort: number;
  epsasDbName: string;
  epsasDbHost: string | null;
  epsasDbPort: number;
  creadoEn: string; // ISO timestamp
  actualizadoEn: string; // ISO timestamp
}

/** Payload para crear un tenant (POST /api/admin/tenants) */
export interface CreateTenantDto {
  nombre: string;
  slug: string;
  dominio: string;
  estado?: EstadoTenant;
  erpDbName: string;
  erpDbHost?: string | null;
  erpDbPort?: number;
  epsasDbName: string;
  epsasDbHost?: string | null;
  epsasDbPort?: number;
}

/** Payload para actualizar un tenant (PATCH /api/admin/tenants/:id) */
export type UpdateTenantDto = Partial<CreateTenantDto>;
