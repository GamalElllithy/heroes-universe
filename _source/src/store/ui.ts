import { create } from 'zustand';

interface UIState {
  productId: string | null;
  eventId: string | null;
  selectorOpen: boolean;
  introDone: boolean;
  openProduct: (id: string | null) => void;
  openEvent: (id: string | null) => void;
  setSelector: (v: boolean) => void;
  finishIntro: () => void;
}

export const useUI = create<UIState>((set) => ({
  productId: null,
  eventId: null,
  selectorOpen: false,
  introDone: false,
  openProduct: (productId) => set({ productId }),
  openEvent: (eventId) => set({ eventId }),
  setSelector: (selectorOpen) => set({ selectorOpen }),
  finishIntro: () => set({ introDone: true })
}));
