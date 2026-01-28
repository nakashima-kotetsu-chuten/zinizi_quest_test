// src/store/useCounterStore.ts
import { create } from "zustand";

export interface CounterStore {
  turn: number;
  increaseTurn: () => void;
}

export const useCounterStore = create<CounterStore>((set) => ({
  turn: 0, // 管理したい状態
  increaseTurn: () => set((state: CounterStore) => ({ turn: state.turn + 1 })), // アクション1
}));
