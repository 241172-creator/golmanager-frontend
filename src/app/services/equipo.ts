import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Equipo } from '../models/golmanager.model';

@Injectable({ providedIn: 'root' })
export class EquipoService {
  private apiUrl = 'http://localhost:8080/api/equipos';

  constructor(private http: HttpClient) {}

  listar(): Observable<ApiResponse<Equipo[]>> {
    return this.http.get<ApiResponse<Equipo[]>>(this.apiUrl);
  }

  guardar(equipo: Equipo): Observable<ApiResponse<Equipo>> {
    return this.http.post<ApiResponse<Equipo>>(this.apiUrl, equipo);
  }
  eliminar(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}