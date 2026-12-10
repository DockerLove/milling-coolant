import { Option } from '../Types/option';

export enum Material {
  Steel = 'steel',
  CastIron = 'cast_iron',
  Aluminium = 'aluminium',
  Copper = 'copper',
}

// Справочник материалов заготовки (лабораторная работа №2)
export const blankMaterials: Option<Material>[] = [
  { id: Material.Steel, label: 'Сталь' },
  { id: Material.CastIron, label: 'Чугун' },
  { id: Material.Aluminium, label: 'Алюминий' },
  { id: Material.Copper, label: 'Медь' },
];
