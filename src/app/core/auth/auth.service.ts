import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, AuthUser } from '../models/auth.model';

const TOKEN_KEY = 'tenant_admin_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenSignal = signal<string | null>(this.leerTokenGuardado());
  private readonly userSignal = signal<AuthUser | null>(
    this.decodificarUsuario(this.leerTokenGuardado()),
  );

  readonly isAuthenticated = computed(() => !!this.tokenSignal());
  readonly currentUser = computed(() => this.userSignal());

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  login(credenciales: LoginRequest): Observable<LoginResponse> {
    // Endpoint real del backend: RootAuthController -> POST /admin/auth/login
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/admin/auth/login`, credenciales)
      .pipe(
        tap((resp) => {
          this.guardarSesion(resp);
        }),
      );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.tokenSignal.set(null);
    this.userSignal.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  private guardarSesion(resp: LoginResponse): void {
    localStorage.setItem(TOKEN_KEY, resp.token);
    this.tokenSignal.set(resp.token);
    this.userSignal.set(this.decodificarUsuario(resp.token));
  }

  private leerTokenGuardado(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  /**
   * El backend (RootUserService.login) solo devuelve { token }.
   * El payload del JWT es { sub, correo, rol }, asi que lo decodificamos
   * en el cliente para mostrar el correo en el navbar sin pedir nada extra.
   */
  private decodificarUsuario(token: string | null): AuthUser | null {
    if (!token) return null;

    try {
      const payloadBase64 = token.split('.')[1];
      const payloadJson = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
      const payload = JSON.parse(payloadJson);

      return {
        id: payload.sub,
        correo: payload.correo,
      };
    } catch {
      return null;
    }
  }
}
