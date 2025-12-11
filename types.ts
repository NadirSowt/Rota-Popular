export type ScreenName = 
  | 'welcome' 
  | 'driver_signup' 
  | 'driver_map' 
  | 'passenger_request' 
  | 'passenger_confirmation' 
  | 'history';

export type UserRole = 'driver' | 'passenger' | null;

export enum CarBrand {
  ONIX = 'Onix',
  GOL = 'Gol',
  PRISMA = 'Prisma',
  HB20 = 'HB20',
  KWID = 'Kwid'
}

export interface DriverData {
  name: string;
  cpf: string;
  plate: string;
  brand: CarBrand;
  kml: number;
}

export interface RideRequest {
  id: string;
  origin: string;
  destination: string;
  status: 'pending' | 'accepted' | 'arriving' | 'completed' | 'cancelled';
  price: number;
  distance: string;
  timestamp: number;
  driver?: DriverData;
}

export interface HistoryItem {
  id: string;
  date: string;
  price: number;
  rating: number;
  origin: string;
  destination: string;
}

export const CAR_CONSUMPTION: Record<CarBrand, number> = {
  [CarBrand.ONIX]: 13.5,
  [CarBrand.GOL]: 12.0,
  [CarBrand.PRISMA]: 14.2,
  [CarBrand.HB20]: 13.0,
  [CarBrand.KWID]: 15.3,
};