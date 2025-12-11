import { CarBrand, HistoryItem } from './types';

export const MOCK_HISTORY: HistoryItem[] = [
  {
    id: '1',
    date: '10/05/2024',
    price: 12.50,
    rating: 5,
    origin: 'Rua das Flores',
    destination: 'Shopping Central'
  },
  {
    id: '2',
    date: '08/05/2024',
    price: 9.80,
    rating: 5,
    origin: 'Av. Paulista',
    destination: 'Metrô Consolação'
  }
];

export const AVAILABLE_CARS = [
  { brand: CarBrand.ONIX, price: 9.50, time: '3 min', image: 'https://picsum.photos/100/60?random=1' },
  { brand: CarBrand.GOL, price: 8.90, time: '5 min', image: 'https://picsum.photos/100/60?random=2' },
  { brand: CarBrand.HB20, price: 10.20, time: '2 min', image: 'https://picsum.photos/100/60?random=3' },
  { brand: CarBrand.PRISMA, price: 11.00, time: '7 min', image: 'https://picsum.photos/100/60?random=4' },
];