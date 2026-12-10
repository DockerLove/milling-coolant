import { createContext, ReactNode, useContext, useState } from 'react';
import { EMPTY_VALUES, MillingValues } from '../Types/milling';

interface MillingContextValue {
  values: MillingValues;
  update: (patch: Partial<MillingValues>) => void;
}

const MillingContext = createContext<MillingContextValue | undefined>(undefined);

// Общее состояние параметров: блоки записывают значения, блок СОЖ их читает
export function MillingProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<MillingValues>(EMPTY_VALUES);

  const update = (patch: Partial<MillingValues>) =>
    setValues((prev) => ({ ...prev, ...patch }));

  return (
    <MillingContext.Provider value={{ values, update }}>
      {children}
    </MillingContext.Provider>
  );
}

export function useMilling(): MillingContextValue {
  const ctx = useContext(MillingContext);
  if (!ctx) {
    throw new Error('useMilling must be used inside MillingProvider');
  }
  return ctx;
}
