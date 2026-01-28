import { GoldType, HumanType, ManaType, Resources } from "./resource";
import { BASE_SHOP_RESET_COST } from "@/types/balance_const";

export class LevelTableItem {
    public readonly level: number;
    public readonly levelUpCost: Resources;
    public readonly shopCardLevel: number;
    public readonly shopCardCount: number;

    constructor(level: number, levelUpCost: Resources, shopCardLevel: number, shopCardCount: number) {
        this.level = level;
        this.levelUpCost = levelUpCost;
        this.shopCardLevel = shopCardLevel;
        this.shopCardCount = shopCardCount;
    }

    getShopResetCost(): Resources {
        let cost: Resources = new Map(BASE_SHOP_RESET_COST);
        for (const key of cost.keys()) {
            cost.set(key, (cost.get(key) ?? 0) * this.shopCardLevel ** 2);
        }
        return cost;
    }
}

export const LEVEL_TABLE: LevelTableItem[] = [
    new LevelTableItem(1, new Map([[GoldType, 0], [ManaType, 50], [HumanType, 0]]), 1, 5),
    new LevelTableItem(2, new Map([[GoldType, 0], [ManaType, 100], [HumanType, 0]]), 3, 6),
    new LevelTableItem(3, new Map([[GoldType, 0], [ManaType, 250], [HumanType, 0]]), 8, 8),
    new LevelTableItem(4, new Map([[GoldType, 0], [ManaType, 1000], [HumanType, 0]]), 12, 10),
    new LevelTableItem(5, new Map([[GoldType, 0], [ManaType, 2500], [HumanType, 0]]), 18, 12),
    new LevelTableItem(6, new Map([[GoldType, 0], [ManaType, 5000], [HumanType, 0]]), 24, 14),
    new LevelTableItem(7, new Map([[GoldType, 0], [ManaType, 10000], [HumanType, 0]]), 30, 16),
    new LevelTableItem(8, new Map([[GoldType, 0], [ManaType, 25000], [HumanType, 0]]), 36, 18),
    new LevelTableItem(9, new Map([[GoldType, 0], [ManaType, 50000], [HumanType, 0]]), 42, 20),
    new LevelTableItem(10, new Map([[GoldType, 0], [ManaType, 100000], [HumanType, 0]]), 48, 22),
];

export const MAX_PLAYER_LEVEL = LEVEL_TABLE.length;
