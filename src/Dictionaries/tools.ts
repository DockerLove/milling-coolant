import { Option } from '../Types/option';

export enum ToolType {
  End = 'end',
  Face = 'face',
  Disk = 'disk',
  Cylindrical = 'cylindrical',
}

export enum ToolMaterial {
  HSS = 'hss',
  Carbide = 'carbide',
}

// Справочник типов фрез (лабораторная работа №7)
export const toolTypes: Option<ToolType>[] = [
  { id: ToolType.End, label: 'Концевая' },
  { id: ToolType.Face, label: 'Торцевая' },
  { id: ToolType.Disk, label: 'Дисковая' },
  { id: ToolType.Cylindrical, label: 'Цилиндрическая' },
];

// Справочник материалов режущей части (лабораторная работа №7)
export const toolMaterials: Option<ToolMaterial>[] = [
  { id: ToolMaterial.HSS, label: 'Быстрорежущая сталь (Р6М5)' },
  { id: ToolMaterial.Carbide, label: 'Твердый сплав (ВК8)' },
];
