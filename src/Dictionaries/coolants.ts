export type Coolant = 'dry' | 'emulsion' | 'semisynthetic' | 'synthetic' | 'oil';

// Порядок важен: при равенстве баллов выбирается более ранний вариант
export const COOLANTS: Coolant[] = ['emulsion', 'semisynthetic', 'synthetic', 'oil', 'dry'];

// Типовые подписи и концентрации. Концентрацию уточнять по паспорту конкретной СОЖ.
export const COOLANT_INFO: Record<Coolant, { label: string; concentration: string }> = {
  dry: { label: 'Сухое фрезерование (без СОЖ, обдув воздухом)', concentration: 'не требуется' },
  emulsion: { label: 'Эмульсол (водная эмульсия)', concentration: '5–8 %' },
  semisynthetic: { label: 'Полусинтетическая СОЖ', concentration: '3–5 %' },
  synthetic: { label: 'Синтетическая СОЖ', concentration: '2–5 %' },
  oil: { label: 'Масло (минеральное, сульфофрезол)', concentration: 'без разбавления' },
};
