import { AxiosError } from "axios";
import axiosInstance from "../config/axios";
import type { ApiError } from "../types";
import {
  type Car,
  type CreateCarRequest,
  type UpdateCarRequest,
  type CarsResponse,
  type CarResponse,
} from "../types/cars";

export const carsService = {
  async getAll(): Promise<Car[]> {
    try {
      const response = await axiosInstance.get<CarsResponse>("/api/v1/cars");
      return response.data;
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const apiError: ApiError = {
          message: error.response?.data?.message || "Error al obtener los cars",
          code: error.response?.data?.code,
          status: error.response?.status,
        };
        throw apiError;
      } else {
        throw error;
      }
    }
  },

  async getById(id: number): Promise<Car> {
    try {
      const response = await axiosInstance.get<CarResponse>(
        `/api/v1/cars/${id}`
      );
      return response.data;
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const apiError: ApiError = {
          message: error.response?.data?.message || "Error al obtener el car",
          code: error.response?.data?.code,
          status: error.response?.status,
        };
        throw apiError;
      } else {
        throw error;
      }
    }
  },

  async create(data: CreateCarRequest): Promise<Car> {
    try {
      const response = await axiosInstance.post<CarResponse>(
        "/api/v1/cars",
        data
      );
      return response.data;
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const apiError: ApiError = {
          message: error.response?.data?.message || "Error al crear el car",
          code: error.response?.data?.code,
          status: error.response?.status,
        };
        throw apiError;
      } else {
        throw error;
      }
    }
  },

  async updateById(data: UpdateCarRequest): Promise<Car> {
    try {
      const response = await axiosInstance.put<CarResponse>(
        `/api/v1/cars/${data.id}`,
        data
      );
      return response.data;
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const apiError: ApiError = {
          message:
            error.response?.data?.message || "Error al actualizar el car",
          code: error.response?.data?.code,
          status: error.response?.status,
        };
        throw apiError;
      } else {
        throw error;
      }
    }
  },

  async deleteById(id: number): Promise<number> {
    try {
      const response = await axiosInstance.delete(`/api/v1/cars/${id}`);
      return response.status;
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        return error.response?.status || 500;
      } else {
        return 500;
      }
    }
  },
};
