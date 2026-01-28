import { create } from "zustand";
import { Area } from "@/types/area";

export interface AreaListStore {
  areaList: Area[];
  addArea: (area: Area) => void;
  removeArea: (index: number) => void;
  updateArea: (index: number, area: Area) => void;
}

export const useAreaListStore = create<AreaListStore>((set) => ({
  areaList: [], // 管理したい状態
  addArea: (area: Area) => set((state: AreaListStore) => {
    const newAreaList = [...state.areaList, area]
    return { areaList: newAreaList }
  }),
  removeArea: (index: number) => set((state: AreaListStore) => {
    const newAreaList = [...state.areaList]
    newAreaList.splice(index, 1)
    return { areaList: newAreaList }
  }),
  updateArea: (index: number, area: Area) => set((state: AreaListStore) => {
    const newAreaList = [...state.areaList]
    newAreaList[index] = area
    return { areaList: newAreaList }
  }),
}));
