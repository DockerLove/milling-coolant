import { Option } from '../Types/option';
import { MillingValues } from '../Types/milling';
import { blankMaterials } from '../Dictionaries/blankMaterials';
import { machines } from '../Dictionaries/machines';
import { toolTypes, toolMaterials } from '../Dictionaries/tools';
import { millingTypes, raOptions } from '../Dictionaries/processing';

const FILE_FORMAT = 'milling-coolant';
const FILE_VERSION = 1;

// Превращает параметры расчёта в текст JSON.
// Станок хранится только идентификатором, поэтому при открытии подтягиваются актуальные данные справочника.
export function serializeCalculation(values: MillingValues): string {
  const data = {
    format: FILE_FORMAT,
    version: FILE_VERSION,
    savedAt: new Date().toISOString(),
    values: { ...values, machine: values.machine ? values.machine.id : null },
  };
  return JSON.stringify(data, null, 2);
}

// Проверяет текст файла и возвращает параметры расчёта.
// При ошибке выбрасывает Error с понятным сообщением на русском языке.
export function parseCalculation(text: string): MillingValues {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Файл повреждён: не удалось прочитать JSON');
  }

  const file = parsed as { format?: unknown; values?: Record<string, unknown> } | null;
  if (!file || file.format !== FILE_FORMAT || !file.values || typeof file.values !== 'object') {
    throw new Error('Это не файл расчета приложения');
  }
  const v = file.values;

  // Значение из справочника: пустое допускается, неизвестное — ошибка
  const pick = <T,>(list: Option<T>[], raw: unknown, field: string): T | null => {
    if (raw === null || raw === undefined || raw === '') return null;
    const found = list.find((o) => o.id === raw);
    if (!found) {
      throw new Error(`Неизвестное значение поля «${field}»: ${String(raw)}`);
    }
    return found.id;
  };

  // Текстовое поле: число или строка переводятся в строку
  const text_ = (raw: unknown): string =>
    typeof raw === 'string' || typeof raw === 'number' ? String(raw) : '';

  let machine: MillingValues['machine'] = null;
  if (v.machine !== null && v.machine !== undefined) {
    machine = machines.find((m) => m.id === v.machine) ?? null;
    if (!machine) {
      throw new Error(`Неизвестный станок с id ${String(v.machine)}`);
    }
  }

  return {
    material: pick(blankMaterials, v.material, 'материал заготовки'),
    machine,
    toolType: pick(toolTypes, v.toolType, 'тип фрезы'),
    toolMaterial: pick(toolMaterials, v.toolMaterial, 'материал режущей части'),
    toolDiameter: text_(v.toolDiameter),
    millingType: pick(millingTypes, v.millingType, 'тип фрезерования'),
    depth: text_(v.depth),
    ra: pick(raOptions, v.ra, 'Ra, мкм'),
    operation: text_(v.operation),
  };
}

// Сохраняет расчёт в файл, который браузер скачивает на компьютер
export function saveCalculation(values: MillingValues): void {
  const blob = new Blob([serializeCalculation(values)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');

  const link = document.createElement('a');
  link.href = url;
  link.download = `milling-calculation-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
