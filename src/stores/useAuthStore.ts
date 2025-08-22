import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "react-toastify";
import { authService } from "../api/auth/authService";
import type { ApiError } from "../api/types/auth";

// Interfaces
interface User {
  username: string;
  id: number;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

interface LoginRegisterBody {
  username: string;
  password: string;
}

interface AuthActions {
  login: (body: LoginRegisterBody) => Promise<void>;
  register: (body: LoginRegisterBody) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
  updateToken: (token: string) => void;
  clearError: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (body: LoginRegisterBody) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login(body);
          set({
            user: {
              username: response.username,
              id: response.id,
            },
            token: response.token,
            isLoading: false,
            error: null,
          });
          toast.success("¡Inicio de sesión exitoso!", {
            position: "top-right",
            autoClose: 3000,
          });
        } catch (error) {
          const apiError = error as ApiError;
          set({
            isLoading: false,
            error: apiError.message,
          });
          throw apiError;
        }
      },

      register: async (body: LoginRegisterBody) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.register(body);
          set({
            user: {
              username: response.username,
              id: response.id,
            },
            token: response.token,
            isLoading: false,
            error: null,
          });
          toast.success("¡Registro exitoso! Bienvenido.", {
            position: "top-right",
            autoClose: 3000,
          });
        } catch (error) {
          const apiError = error as ApiError;
          set({
            isLoading: false,
            error: apiError.message,
          });
          throw apiError;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isLoading: false,
          error: null,
        });
      },

      updateUser: (user: User) =>
        set((state) => ({
          ...state,
          user,
        })),

      updateToken: (token: string) =>
        set((state) => ({
          ...state,
          token,
        })),

      clearError: () =>
        set({
          error: null,
        }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
);
