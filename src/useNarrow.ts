import { useEffect, useState } from 'react';
const query = '(max-width:860px)';
export function useNarrow() {
  const [n, set] = useState(() => matchMedia(query).matches);
  useEffect(() => { const m = matchMedia(query), f = () => set(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
