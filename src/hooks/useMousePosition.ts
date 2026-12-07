import { useState, useCallback } from 'react';
import { CursorVariant } from '../types/portfolio';

export function useMousePosition() {
  const [cursorText, setCursorText] = useState<string>('');
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default');

  const setCursorState = useCallback((text = '', variant: CursorVariant = 'hover') => {
    setCursorText(text);
    setCursorVariant(variant);
  }, []);

  const resetCursorState = useCallback(() => {
    setCursorText('');
    setCursorVariant('default');
  }, []);

  return {
    cursorText,
    cursorVariant,
    setCursorState,
    resetCursorState
  };
}
