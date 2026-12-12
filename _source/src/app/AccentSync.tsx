import { useEffect } from 'react';
import { heroById } from '@/data/characters';
import { useHeroPick } from '@/store/hero';

export function AccentSync() {
  const heroId = useHeroPick((s) => s.heroId);
  useEffect(() => {
    const hero = heroById(heroId ?? undefined);
    const root = document.documentElement;
    root.style.setProperty('--accent', hero ? hero.colors.accent : '#E53935');
    root.style.setProperty('--accent-2', hero ? hero.colors.secondary : '#2788E8');
  }, [heroId]);
  return null;
}
