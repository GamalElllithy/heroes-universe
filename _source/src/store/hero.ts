import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface HeroState {
  heroId: string | null;
  setHero: (id: string | null) => void;
}

export const useHeroPick = create<HeroState>()(
  persist(
    (set) => ({ heroId: null, setHero: (heroId) => set({ heroId }) }),
    { name: 'heroes-hero' }
  )
);
