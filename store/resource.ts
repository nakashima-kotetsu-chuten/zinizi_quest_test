import { create } from "zustand"
import { Resources, ResourceType, BASE_RESOURCES } from "@/types/resource"

export const useResourceStore = create<ResourceStore>((set) => ({
    resources: new Map<ResourceType, number>(BASE_RESOURCES),
    setResources: (resources: Resources) => set({ resources }),
}))
