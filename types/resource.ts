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
