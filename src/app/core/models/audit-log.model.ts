export type AuditAccion = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT';

/**
 * Refleja la entidad AuditLog en MASTER_DB (backend NestJS).
 * No modificar nombres de campos: deben coincidir con el DTO del backend.
 */
export interface AuditLog {
    id: string;
    tenantId: string | null;
    tenantSlug: string | null;
    usuario: string;
    accion: AuditAccion;
    modulo: string;
    descripcion: string | null;
    fecha: string; // ISO timestamp
}

/** Filtros para GET /api/admin/audit */
export interface AuditLogFiltros {
    tenantId?: string;
    desde?: string;
    hasta?: string;
    accion?: AuditAccion;
}

/** Colores Tailwind por acción — usados en badges de la tabla */
export const ACCION_COLORES: Record<AuditAccion, string> = {
    CREATE: 'bg-green-100 text-green-800',
    UPDATE: 'bg-blue-100 text-blue-800',
    DELETE: 'bg-red-100 text-red-800',
    LOGIN: 'bg-purple-100 text-purple-800',
    LOGOUT: 'bg-gray-100 text-gray-700',
};