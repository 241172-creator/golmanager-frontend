import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, GoleadorDTO } from '../models/golmanager.model';

@Injectable({ providedIn: 'root' })
export class GolService {
  private apiUrl = 'http://localhost:8080/api/goles';

  constructor(private http: HttpClient) {}

  listarGoleadores(): Observable<ApiResponse<GoleadorDTO[]>> {
    return this.http.get<ApiResponse<GoleadorDTO[]>>(`${this.apiUrl}/goleadores`);
  }
}