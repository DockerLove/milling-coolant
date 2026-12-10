// Элемент справочника: идентификатор и подпись для пользователя
export interface Option<T> {
  id: T;
  label: string;
}

// Поиск элемента справочника по идентификатору (для value в Autocomplete)
export const findOption = <T,>(list: Option<T>[], id: T | null): Option<T> | null =>
  list.find((o) => o.id === id) ?? null;
