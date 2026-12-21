export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface Equipo {
  id?: number;
  nombre: string;
  ciudad: string;
}

export interface Jugador {
  id?: number;
  nombre: string;
  edad: number;
  equipoId: number;
}

export interface Partido {
  id?: number;
  equipoLocalId: number;
  equipoVisitanteId: number;
  fecha: string;
  golesLocal: number;
  golesVisitante: number;
}

export interface GoleadorDTO {
  jugador: string;
  equipo: string;
  goles: number;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresInSeconds: number;
}