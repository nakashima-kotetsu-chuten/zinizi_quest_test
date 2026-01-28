import { GoldType, ManaType, HumanType } from "@/types/resource";
import { Resources } from "@/types/resource";

export const HUMAN_UNIT_VALUE = 100
export const MAX_CARD_LEVEL = 10
export const BASE_SHOP_RESET_COST: Resources = new Map([[GoldType, 10], [ManaType, 0], [HumanType, 0]])
