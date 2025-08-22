import { create } from "zustand";
import { toast } from "react-toastify";
import { carsService } from "../api/cars/carsService";
import type {
  Car,
  CreateCarRequest,
  UpdateCarRequest,
  ApiError,
} from "../api/types";

interface CarsState {
  cars: Car[];
  selectedCar: Car | null;
  isLoading: boolean;
  error: string | null;
}

interface CarsActions {
  getAll: () => Promise<void>;
  getById: (id: number) => Promise<void>;
  create: (data: CreateCarRequest) => Promise<void>;
  updateById: (data: UpdateCarRequest) => Promise<void>;
  deleteById: (id: number) => Promise<void>;

  // Acciones de estado
  setSelectedCar: (car: Car | null) => void;
  clearError: () => void;
  clearCars: () => void;
}

type CarsStore = CarsState & CarsActions;

export const useCarsStore = create<CarsStore>((set) => ({
  cars: [],
  selectedCar: null,
  isLoading: false,
  error: null,

  getAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const cars = await carsService.getAll();
      set({ cars, isLoading: false, error: null });
    } catch (error) {
      const apiError = error as ApiError;
      set({ isLoading: false, error: apiError.message });
      throw apiError;
    }
  },

  getById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const car = await carsService.getById(id);
      set({ selectedCar: car, isLoading: false, error: null });
    } catch (error) {
      const apiError = error as ApiError;
      set({ isLoading: false, error: apiError.message });
      throw apiError;
    }
  },

  create: async (data: CreateCarRequest) => {
    set({ isLoading: true, error: null });
    try {
      const newCar = await carsService.create(data);
      set((state) => ({
        cars: [...state.cars, newCar],
        isLoading: false,
        error: null,
      }));
      toast.success("Car creado exitosamente", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      const apiError = error as ApiError;
      set({ isLoading: false, error: apiError.message });
      throw apiError;
    }
  },

  updateById: async (data: UpdateCarRequest) => {
    set({ isLoading: true, error: null });
    try {
      const updatedCar = await carsService.updateById(data);
      set((state) => ({
        cars: state.cars.map((car) => (car.id === data.id ? updatedCar : car)),
        selectedCar: updatedCar,
        isLoading: false,
        error: null,
      }));
      toast.success("Car actualizado exitosamente", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      const apiError = error as ApiError;
      set({ isLoading: false, error: apiError.message });
      throw apiError;
    }
  },

  deleteById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      await carsService.deleteById(id);
      set((state) => ({
        cars: state.cars.filter((car) => car.id !== id),
        selectedCar: state.selectedCar?.id === id ? null : state.selectedCar,
        isLoading: false,
        error: null,
      }));
      toast.success("Car eliminado exitosamente", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      const apiError = error as ApiError;
      set({ isLoading: false, error: apiError.message });
      throw apiError;
    }
  },

  setSelectedCar: (car: Car | null) => set({ selectedCar: car }),

  clearError: () => set({ error: null }),

  clearCars: () => set({ cars: [], selectedCar: null, error: null }),
}));
