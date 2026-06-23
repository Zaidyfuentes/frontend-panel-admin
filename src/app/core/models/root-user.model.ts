/**
 * Refleja la entidad RootUser en MASTER_DB (backend NestJS).
 * No modificar nombres de campos: deben coincidir con el DTO del backend.
 */
export interface RootUser {
    id: string; // uuid
    nombre: string;
    correo: string;
    creadoEn: string; // ISO timestamp
}

/** Payload para crear un root user (POST /api/admin/root-users) */
export interface CreateRootUserDto {
    nombre: string;
    correo: string;
    password: string;
}

/** Payload para editar un root user (PATCH /api/admin/root-users/:id) */
export interface UpdateRootUserDto {
    nombre?: string;
    correo?: string;
    password?: string;
}
