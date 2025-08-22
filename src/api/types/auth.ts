// Tipos para autenticación
export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  username: string;
  id: number;
  token: string;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}
