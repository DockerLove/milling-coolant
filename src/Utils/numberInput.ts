import type { KeyboardEvent } from 'react';

// Запрет ввода знака «минус» в числовых полях (лабораторные работы №7 и №8)
export const blockMinus = (e: KeyboardEvent<Element>) => {
  if (e.key === '-') {
    e.preventDefault();
  }
};
