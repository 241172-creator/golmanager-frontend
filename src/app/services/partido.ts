import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Partido } from '../models/golmanager.model';

@Injectable({ providedIn: 'root' })
export class PartidoService {
  private apiUrl = 'http://localhost:8080/api/partidos';

  constructor(private http: HttpClient) {}

  listar(): Observable<ApiResponse<Partido[]>> {
    return this.http.get<ApiResponse<Partido[]>>(this.apiUrl);
  }

  guardar(partido: Partido): Observable<ApiResponse<Partido>> {
    return this.http.post<ApiResponse<Partido>>(this.apiUrl, partido);
  }
  eliminar(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}