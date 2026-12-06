import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Analysis, RoomInput } from './rules';
const initial: RoomInput = { photo: '', room: 'Гостиная', budget: 300000, style: 'Скандинавский', customStyle: '', categories: ['Диван', 'Свет', 'Декор'], length: null, width: null, area: null, updateScope: 'Дополнить интерьер', city: 'Алматы', adjustment: '' };
const InteriorContext = createContext<{ input: RoomInput; setInput: React.Dispatch<React.SetStateAction<RoomInput>>; analysis: Analysis | null; setAnalysis: React.Dispatch<React.SetStateAction<Analysis | null>> } | null>(null);
export function InteriorProvider({ children }: { children: ReactNode }) {
  const [input, setInput] = useState(initial);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  return <InteriorContext.Provider value={{ input, setInput, analysis, setAnalysis }}>{children}</InteriorContext.Provider>;
}
export function useInterior() {
  const context = useContext(InteriorContext);
  if (!context) throw new Error('InteriorProvider required');
  return context;
}
