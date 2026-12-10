import { Option } from '../Types/option';

export enum MillingType {
  Roughing = 'roughing',
  SemiFinishing = 'semi_finishing',
  Finishing = 'finishing',
}

// Справочник типов фрезерования (лабораторная работа №8)
export const millingTypes: Option<MillingType>[] = [
  { id: MillingType.Roughing, label: 'Черновое' },
  { id: MillingType.SemiFinishing, label: 'Получистовое' },
  { id: MillingType.Finishing, label: 'Чистовое' },
];

// Стандартный ряд шероховатости Ra, мкм (лабораторная работа №8)
export const RA_VALUES: number[] = [0.8, 1.6, 3.2, 6.3, 12.5];

export const raOptions: Option<number>[] = RA_VALUES.map((v) => ({ id: v, label: String(v) }));
