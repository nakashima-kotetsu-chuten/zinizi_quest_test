// src/store/useCounterStore.ts
import { create } from "zustand";

export interface BalanceValueStore {
  balanceValue: number;
  countShopReset: number;
  updateBalanceValue: (value: number) => void;
  updateCountShopReset: (value: number) => void;
}

export const useBalanceValueStore = create<BalanceValueStore>((set) => ({
  balanceValue: 1,
  countShopReset: 0,
  updateBalanceValue: (value: number) => set({ balanceValue: value }),
  updateCountShopReset: (value: number) => set({ countShopReset: value }),
}));
