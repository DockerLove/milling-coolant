import { Material } from '../Dictionaries/blankMaterials';
import { ToolType, ToolMaterial } from '../Dictionaries/tools';
import { MillingType } from '../Dictionaries/processing';
import { Machine } from './machine';

// Все параметры, введённые пользователем в блоках интерфейса
export interface MillingValues {
  material: Material | null;     // Параметры заготовки
  machine: Machine | null;       // Параметры станка
  toolType: ToolType | null;     // Параметры фрезы
  toolMaterial: ToolMaterial | null;
  toolDiameter: string;          // мм, значение из поля ввода
  millingType: MillingType | null; // Параметры обработки
  depth: string;                 // мм
  ra: number | null;             // мкм
  operation: string;
}

export const EMPTY_VALUES: MillingValues = {
  material: null,
  machine: null,
  toolType: null,
  toolMaterial: null,
  toolDiameter: '',
  millingType: null,
  depth: '',
  ra: null,
  operation: '',
};
