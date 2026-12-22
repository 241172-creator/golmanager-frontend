import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Jugador } from '../models/golmanager.model';

@Injectable({ providedIn: 'root' })
export class JugadorService {
  private apiUrl = 'http://localhost:8080/api/jugadores';

  constructor(private http: HttpClient) {}

  listar(): Observable<ApiResponse<Jugador[]>> {
    return this.http.get<ApiResponse<Jugador[]>>(this.apiUrl);
  }

  guardar(jugador: Jugador): Observable<ApiResponse<Jugador>> {
    return this.http.post<ApiResponse<Jugador>>(this.apiUrl, jugador);
  }

  eliminar(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}