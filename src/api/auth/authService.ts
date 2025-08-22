import axiosInstance from "../config/axios";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  ApiError,
} from "../types/auth";

export const authService = {
  /**
   * Registra un nuevo usuario
   * @param data - Datos del usuario a registrar
   * @returns Promise con la respuesta de autenticación
   */
  async register(data: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await axiosInstance.post<AuthResponse>(
        "/api/v1/users/register",
        data
      );
      return response.data;
    } catch (error: any) {
      const apiError: ApiError = {
        message: error.response?.data?.message || "Error en el registro",
        code: error.response?.data?.code,
        status: error.response?.status,
      };
      throw apiError;
    }
  },

  /**
   * Inicia sesión de un usuario
   * @param data - Credenciales del usuario
   * @returns Promise con la respuesta de autenticación
   */
  async login(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await axiosInstance.post<AuthResponse>(
        "/api/v1/users/login",
        data
      );
      return response.data;
    } catch (error: any) {
      const apiError: ApiError = {
        message:
          error.response?.data?.message || "Error en el inicio de sesión",
        code: error.response?.data?.code,
        status: error.response?.status,
      };
      throw apiError;
    }
  },
};
