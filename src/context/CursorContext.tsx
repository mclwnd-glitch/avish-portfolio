import React, { createContext, useCallback, useContext, useState } from 'react';

type CursorVariant = 'default' | 'pointer' | 'project' | 'drag' | 'text';

interface CursorContextValue {
  variant: CursorVariant;
  label: string;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState<string>('');

  const setCursor = useCallback((nextVariant: CursorVariant, nextLabel = '') => {
    setVariant(nextVariant);
    setLabel(nextLabel);
  }, []);

  const resetCursor = useCallback(() => {
    setVariant('default');
    setLabel('');
  }, []);

  return (
    <CursorContext.Provider value={{ variant, label, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
};

export function useCursor(): CursorContextValue {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error('useCursor must be used inside CursorProvider');
  return ctx;
}
