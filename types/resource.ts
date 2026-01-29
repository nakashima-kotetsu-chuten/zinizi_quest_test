export class ResourceType {
    public readonly id: string;
    public readonly name: string;
    public readonly description: string;
    public readonly image: string;

    constructor(id: string, name: string, description: string, image: string) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.image = image;
    }
}

export const GoldType = new ResourceType("gold", "金", "物資や人材を購入するためのお金", "https://example.com/image.png");
export const ManaType = new ResourceType("mana", "マナ", "自身や人材の強化に利用できる魔力の結晶", "https://example.com/image.png");
export const HumanType = new ResourceType("human", "労働者", "各所に配置可能な下級労働者", "https://example.com/image.png");

export type Resources = Map<ResourceType, number>;

export const BASE_RESOURCES: Resources = new Map<ResourceType, number>([
    [GoldType, 0],
    [ManaType, 0],
    [HumanType, 0]
]);

export function sumResources(resources1: Resources, resources2: Resources): Resources {
    const newResources = new Map<ResourceType, number>(BASE_RESOURCES);
    const keys = Array.from(resources1.keys()).concat(Array.from(resources2.keys()));
    for (const key of keys) {
        newResources.set(key, (resources1.get(key) ?? 0) + (resources2.get(key) ?? 0));
    }
    return newResources;
}

export function subtractResources(resources1: Resources, resources2: Resources): Resources {
    const newResources = new Map<ResourceType, number>(BASE_RESOURCES);
    const keys = Array.from(resources1.keys()).concat(Array.from(resources2.keys()));
    for (const key of keys) {
        newResources.set(key, (resources1.get(key) ?? 0) - (resources2.get(key) ?? 0));
    }
    return newResources;
}

export function checkSubtractResources(resources: Resources, cost: Resources): boolean {
    return !Array.from(cost.keys()).some((key: ResourceType) => (resources.get(key) ?? 0) < (cost.get(key) ?? 0));
}

export function multiplyResources(resources: Resources, multiplier: number): Resources {
    const newResources = new Map<ResourceType, number>(BASE_RESOURCES);
    for (const [key, value] of resources.entries()) {
        newResources.set(key, Math.floor(value * multiplier));
    }
    return newResources;
}
