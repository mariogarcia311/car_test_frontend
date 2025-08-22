// Tipos para cars
export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  licensePlate: string;
  color: string;
}

export interface CreateCarRequest {
  brand: string;
  model: string;
  year: number;
  licensePlate: string;
  color: string;
}

export interface UpdateCarRequest {
  id: number;
  brand: string;
  model: string;
  year: number;
  licensePlate: string;
  color: string;
}

export type CarsResponse = Car[];

export type CarResponse = Car;
