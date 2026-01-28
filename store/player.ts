import { LEVEL_TABLE, LevelTableItem } from "@/types/level";
import { create } from "zustand";

export interface PlayerStore {
  level: number;
  levelInfo: LevelTableItem | undefined;
  addLevel: () => void;
}

export const usePlayerStore = create<PlayerStore>((set) => ({
  level: 1, // 管理したい状態
  levelInfo: LEVEL_TABLE.find((level) => level.level === 1),
  addLevel: () => set((state: PlayerStore) => {
    const levelInfo = LEVEL_TABLE.find((level) => level.level === state.level + 1);
    return { level: state.level + 1, levelInfo: levelInfo }
  }),
}));
