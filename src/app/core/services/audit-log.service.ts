import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuditLog, AuditLogFiltros } from '../models/audit-log.model';

@Injectable({ providedIn: 'root' })
export class AuditLogService {
  private readonly baseUrl = `${environment.apiUrl}/admin/audit`;

  constructor(private http: HttpClient) {}

  /** GET /api/admin/audit?tenantId=&desde=&hasta=&accion= */
  obtenerLogs(filtros: AuditLogFiltros = {}): Observable<AuditLog[]> {
    let params = new HttpParams();
    if (filtros.tenantId) params = params.set('tenantId', filtros.tenantId);
    if (filtros.desde) params = params.set('desde', filtros.desde);
    if (filtros.hasta) params = params.set('hasta', filtros.hasta);
    if (filtros.accion) params = params.set('accion', filtros.accion);

    return this.http.get<AuditLog[]>(this.baseUrl, { params });
  }
}
