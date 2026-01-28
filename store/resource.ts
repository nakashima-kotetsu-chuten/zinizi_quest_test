import { create } from "zustand"
import { Resources, ResourceType, BASE_RESOURCES } from "@/types/resource"

export interface ResourceStore {
    resources: Resources;
    setResources: (resources: Resources) => void;
}

export const useResourceStore = create<ResourceStore>((set) => ({
    resources: new Map<ResourceType, number>(BASE_RESOURCES),
    setResources: (resources: Resources) => set((state: ResourceStore) => ({ resources })),
}))
