import { Resources, BASE_RESOURCES, HumanType, GoldType, ManaType } from "@/types/resource"
import { Card } from "@/types/card"
import { ResourceType } from "@/types/resource"

const LEVEL_UP_REWARD_CONST = 0.8
const LEVEL_UP_REWARD_VALUE = 20
const LEVEL_UP_UNIT_RANDOM = 0.2
const LEVEL_UP_UNIT_VALUE = 5
const POWER_SLOT_INIT = 3
const MANAGEMENT_SLOT_INIT = 1
const BASE_AREA_COST = new Map([[GoldType, 20], [ManaType, 5], [HumanType, 30]])


export class Area {
    public name: string;
    public level: number;
    public unitPower: number;
    public unitManagement: number;
    public goodness: number;
    public reward: Resources;
    public powerSlotLimit: number = POWER_SLOT_INIT;
    public managementSlotLimit: number = MANAGEMENT_SLOT_INIT;
    public powerSlot: number[] = [];
    public managementSlot: number[] = [];
    public human: number = 0;

    constructor(name: string, level: number, unitPower: number, unitManagement: number, goodness: number, reward: Resources) {
        this.name = name;
        this.level = level;
        this.unitPower = unitPower;
        this.unitManagement = unitManagement
        this.goodness = goodness;
        this.reward = reward
    }

    level_up(level: number) {
        this.level = this.level + level
        // +-ランダム分だけunitの増減値がぶれる
        this.unitPower = this.unitPower + Math.floor(LEVEL_UP_UNIT_VALUE * level * (1 - LEVEL_UP_UNIT_RANDOM + 2 * (LEVEL_UP_UNIT_RANDOM) * Math.random()))
        this.unitManagement = this.unitManagement + Math.floor(LEVEL_UP_UNIT_VALUE * level * (1 - LEVEL_UP_UNIT_RANDOM + 2 * (LEVEL_UP_UNIT_RANDOM) * Math.random()))
        const rewardKeys = Object.keys(this.reward)
        // rewardの全値の合計値
        let totalReward = 0;
        for (const key of rewardKeys) {
            totalReward += this.reward[key as keyof Resources];
        }
        for (const key of rewardKeys) {
            this.reward[key as keyof Resources] = this.reward[key as keyof Resources] + Math.floor(LEVEL_UP_REWARD_VALUE * LEVEL_UP_REWARD_CONST * this.reward[key as keyof Resources] / totalReward)
        }
        // ランダムにrandomRewardValueをrewardに割り振って加算する
        const randomRewardValue = LEVEL_UP_REWARD_VALUE * (1 - LEVEL_UP_REWARD_CONST)
        let remaining = Math.floor(randomRewardValue);
        const shuffledKeys = rewardKeys.sort(() => Math.random() - 0.5);
        for (let i = 0; i < shuffledKeys.length; i++) {
            if (i === shuffledKeys.length - 1) {
                // 残りを全て最後のキーに
                this.reward[shuffledKeys[i] as keyof Resources] += remaining;
            } else {
                // 0から残りの間でランダムな値
                const add = Math.floor(Math.random() * (remaining + 1));
                this.reward[shuffledKeys[i] as keyof Resources] += add;
                remaining -= add;
            }
        }
        this.powerSlotLimit += 1
        this.managementSlotLimit += 1
    }

    getReward(power: number, management: number): Resources{
        const quality = Math.min(Math.floor(power / this.unitPower), Math.floor(management / this.unitManagement))
        const resources: Resources = new Map<ResourceType, number>(BASE_RESOURCES);
        for (const [key, value] of this.reward.entries()) {
            resources.set(key, (resources.get(key) || 0) + quality * value)
        }
        return resources
    }

    setPowerSlot(card_index: number): boolean {
        if (this.powerSlot.length >= this.powerSlotLimit) return false
        this.powerSlot.push(card_index)
        return true
    }
    removePowerSlot(index: number): number | null {
        if (this.powerSlot.length <= index) return null
        const card_index = this.powerSlot[index]
        this.powerSlot.splice(index, 1)
        return card_index
    }

    setManagementSlot(card_index: number): boolean {
        if (this.managementSlot.length >= this.managementSlotLimit) return false
        this.managementSlot.push(card_index)
        return true
    }
    removeManagementSlot(index: number): number | null {
        if (this.managementSlot.length <= index) return null
        const card_index = this.managementSlot[index]
        this.managementSlot.splice(index, 1)
        return card_index
    }
}

export const addAreaCost = (count: number): Resources => {
    const cost = new Map<ResourceType, number>(BASE_AREA_COST)
    for (const [key, value] of cost.entries()) {
        cost.set(key, value * (count ** 2))
    }
    return cost
}

export const RandomArea = (name: string, level: number = 1): Area => {
    const rewardValue = (Math.floor(Math.random() * 15) + 15)
    const gold = Math.floor(Math.random() * rewardValue)
    const mana = Math.floor(Math.random() * (rewardValue - gold))
    const human = rewardValue - gold - mana

    const area = new Area(
        name,
        1,
        Math.floor(Math.random() * 10) + 1,
        Math.floor(Math.random() * 10) + 1,
        Math.floor(Math.random() * 10) + 1,
        new Map([[GoldType, gold + 2], [ManaType, mana + 1], [HumanType, human + 2]])
    )
    if (level > 1) {
        area.level_up(level - 1)
    }
    return area
}

export const getAreaLevelUpCost = (level: number): Resources => {
    const gold = 5 * (level ** 2)
    return new Map([[GoldType, gold]])
}
