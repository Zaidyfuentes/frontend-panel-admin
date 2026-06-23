import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateTenantDto, Tenant, UpdateTenantDto } from '../models/tenant.model';

@Injectable({ providedIn: 'root' })
export class TenantService {
  private readonly baseUrl = `${environment.apiUrl}/admin/tenants`;

  constructor(private http: HttpClient) {}

  crear(dto: CreateTenantDto): Observable<Tenant> {
    return this.http.post<Tenant>(this.baseUrl, dto);
  }

  obtenerTodos(): Observable<Tenant[]> {
    return this.http.get<Tenant[]>(this.baseUrl);
  }

  obtenerPorId(id: string): Observable<Tenant> {
    return this.http.get<Tenant>(`${this.baseUrl}/${id}`);
  }

  obtenerPorSlug(slug: string): Observable<Tenant> {
    return this.http.get<Tenant>(`${this.baseUrl}/slug/${slug}`);
  }

  actualizar(id: string, dto: UpdateTenantDto): Observable<Tenant> {
    return this.http.patch<Tenant>(`${this.baseUrl}/${id}`, dto);
  }

  eliminar(id: string): Observable<void> {
    // Soft delete en backend: cambia estado a 'inactivo'.
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  toggleEstado(id: string, estado: 'activo' | 'inactivo') {
    return this.http.patch<Tenant>(`${this.baseUrl}/${id}`, { estado });
  }
  verificarConexion(id: string) {
    return this.http.get<{ erpDb: boolean; epsasDb: boolean }>(`${this.baseUrl}/${id}/verificar`);
  }
}
