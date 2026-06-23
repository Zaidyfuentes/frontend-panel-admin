export interface LoginRequest {
  correo: string;
  password: string;
}

/**
 * Respuesta real de RootUserService.login() en el backend:
 * solo devuelve { token }. El payload del JWT trae { sub, correo, rol }.
 */
export interface LoginResponse {
  token: string;
}

export interface AuthUser {
  id: string;
  correo: string;
}
