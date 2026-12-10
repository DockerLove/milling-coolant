import { Material } from '../Dictionaries/blankMaterials';
import { ToolMaterial } from '../Dictionaries/tools';
import { MillingType } from '../Dictionaries/processing';
import { COOLANTS, COOLANT_INFO, Coolant } from '../Dictionaries/coolants';
import { MillingValues } from '../Types/milling';

// Пороговые значения правил
export const DEPTH_THRESHOLD_MM = 3;  // глубина, выше которой растёт тепловыделение
export const FINE_RA = 1.6;           // Ra, при котором важна смазка
export const ROUGH_RA = 6.3;          // Ra, при котором достаточно охлаждения

// Базовые баллы пригодности СОЖ по материалу заготовки (шкала 0..3).
// Значения экспертные, их нужно сверить со справочником СОЖ.
const BASE_SCORES: Record<Material, Record<Coolant, number>> = {
  [Material.Steel]:     { dry: 0, emulsion: 3, semisynthetic: 2, synthetic: 2, oil: 2 },
  [Material.CastIron]:  { dry: 3, emulsion: 2, semisynthetic: 1, synthetic: 1, oil: 0 },
  [Material.Aluminium]: { dry: 1, emulsion: 3, semisynthetic: 2, synthetic: 1, oil: 2 },
  [Material.Copper]:    { dry: 1, emulsion: 2, semisynthetic: 2, synthetic: 1, oil: 3 },
};

export type CoolantSelection =
  | { ok: false; missing: string[] }
  | {
      ok: true;
      best: Coolant;
      alternative: Coolant;
      scores: Record<Coolant, number>;
      reasons: string[];
    };

// Алгоритм выбора СОЖ:
// 1. Проверка полноты входных данных.
// 2. Базовые баллы по материалу заготовки.
// 3. Исключение недопустимых вариантов (сухая обработка).
// 4. Корректировка баллов по материалу инструмента, типу фрезерования,
//    шероховатости и глубине резания.
// 5. Ранжирование допустимых СОЖ по баллам.
export function selectCoolant(v: MillingValues): CoolantSelection {
  const depth = parseFloat(v.depth.replace(',', '.'));
  const { material, toolMaterial, millingType, ra } = v;

  const missing: string[] = [];
  if (!material) missing.push('материал заготовки');
  if (!toolMaterial) missing.push('материал режущей части');
  if (!millingType) missing.push('тип фрезерования');
  if (ra === null) missing.push('шероховатость Ra');
  if (Number.isNaN(depth)) missing.push('глубина фрезерования');

  if (!material || !toolMaterial || !millingType || ra === null || Number.isNaN(depth)) {
    return { ok: false, missing };
  }

  const scores = {} as Record<Coolant, number>;
  for (const c of COOLANTS) {
    scores[c] = BASE_SCORES[material][c];
  }

  const reasons: string[] = ['Базовые баллы по материалу заготовки'];

  const add = (c: Coolant, delta: number, reason: string) => {
    scores[c] += delta;
    const sign = delta > 0 ? '+' : '';
    reasons.push(`${reason} → ${COOLANT_INFO[c].label}: ${sign}${delta}`);
  };

  // Шаг 3. Допустимость сухой обработки
  const allowed = new Set<Coolant>(COOLANTS);
  const dryAllowed =
    material === Material.CastIron ||
    (material === Material.Aluminium && toolMaterial === ToolMaterial.Carbide);
  if (!dryAllowed) {
    allowed.delete('dry');
    reasons.push('Сухое фрезерование исключено для данной пары «материал — инструмент»');
  }

  // Шаг 4а. Материал режущей части
  if (toolMaterial === ToolMaterial.HSS) {
    add('oil', 1, 'Быстрорежущая сталь: важна смазывающая способность');
    add('semisynthetic', 1, 'Быстрорежущая сталь: важна смазывающая способность');
    add('dry', -2, 'Быстрорежущая сталь плохо работает без охлаждения');
  } else {
    add('dry', 1, 'Твёрдый сплав выдерживает нагрев без охлаждения');
  }

  // Шаг 4б. Тип фрезерования
  switch (millingType) {
    case MillingType.Roughing:
      add('emulsion', 2, 'Черновое фрезерование: нужен большой отвод тепла');
      add('synthetic', 1, 'Черновое фрезерование: нужен большой отвод тепла');
      break;
    case MillingType.SemiFinishing:
      add('emulsion', 1, 'Получистовое фрезерование: умеренный отвод тепла');
      break;
    case MillingType.Finishing:
      add('oil', 2, 'Чистовое фрезерование: важна смазка для качества поверхности');
      add('semisynthetic', 1, 'Чистовое фрезерование: важна смазка для качества поверхности');
      add('dry', -1, 'Чистовое фрезерование: сухая обработка ухудшает поверхность');
      break;
  }

  // Шаг 4в. Шероховатость
  if (ra <= FINE_RA) {
    add('oil', 1, `Ra ≤ ${FINE_RA} мкм: требуется смазка`);
    add('semisynthetic', 1, `Ra ≤ ${FINE_RA} мкм: требуется смазка`);
  } else if (ra >= ROUGH_RA) {
    add('emulsion', 1, `Ra ≥ ${ROUGH_RA} мкм: достаточно охлаждения`);
  }

  // Шаг 4г. Глубина резания
  if (depth > DEPTH_THRESHOLD_MM) {
    add('emulsion', 1, `Глубина больше ${DEPTH_THRESHOLD_MM} мм: повышенное тепловыделение`);
    add('synthetic', 1, `Глубина больше ${DEPTH_THRESHOLD_MM} мм: повышенное тепловыделение`);
  }

  // Шаг 5. Ранжирование допустимых вариантов
  const ranked = COOLANTS.filter((c) => allowed.has(c)).sort(
    (a, b) => scores[b] - scores[a] || COOLANTS.indexOf(a) - COOLANTS.indexOf(b)
  );
  const [best, alternative] = ranked;

  reasons.push(`Итог: ${COOLANT_INFO[best].label} (балл ${scores[best]})`);

  return { ok: true, best, alternative, scores, reasons };
}
