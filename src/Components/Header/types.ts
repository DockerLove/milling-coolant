// Идентификаторы кнопок заголовка (лабораторная работа №3)
export enum HeaderItem {
  Open = 'open',
  Save = 'save',
  Reset = 'reset',
}

export interface HeaderMenuItem {
  id: HeaderItem;
  title: string;
}
