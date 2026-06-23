import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Dominio, DominioDto } from '../models/dominio.model';

@Injectable({ providedIn: 'root' })
export class DominioService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/admin/dominios`;

  obtenerTodos(): Observable<Dominio[]> {
    return this.http.get<Dominio[]>(this.base);
  }

  obtenerPorTenant(tenantId: string): Observable<Dominio[]> {
    return this.http.get<Dominio[]>(`${this.base}?tenantId=${tenantId}`);
  }

  obtenerPorId(id: string): Observable<Dominio> {
    return this.http.get<Dominio>(`${this.base}/${id}`);
  }

  crear(dto: DominioDto): Observable<Dominio> {
    return this.http.post<Dominio>(this.base, dto);
  }

  actualizar(id: string, dto: Partial<DominioDto>): Observable<Dominio> {
    return this.http.patch<Dominio>(`${this.base}/${id}`, dto);
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  verificarSSL(id: string): Observable<{ valido: boolean; expira?: string }> {
    return this.http.get<{ valido: boolean; expira?: string }>(`${this.base}/${id}/ssl`);
  }
}
