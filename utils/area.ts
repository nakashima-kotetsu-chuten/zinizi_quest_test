import { Area } from "@/types/area"
import { Card } from "@/types/card"
import { Resources, ResourceType, BASE_RESOURCES } from "@/types/resource"
import { HUMAN_UNIT_VALUE } from "@/types/balance_const"

export const pastTurn = (areaList: Area[], cardList: Card[]): Resources => {
    const reward: Resources = new Map<ResourceType, number>(BASE_RESOURCES)
    for (const area of areaList) {
        const areaReward = area.getReward(getAreaPower(area, cardList), getAreaManagement(area, cardList))
        for (const [resource, value] of areaReward.entries()) {
            reward.set(resource, (reward.get(resource) || 0) + value)
        }
    }
    return reward
}


export const getAreaPower = (area: Area, cardList: Card[]) => {
    let power = Math.floor(area.human / HUMAN_UNIT_VALUE)
    for (const cardIndex of area.powerSlot) {
        power = power + Math.floor(cardList[cardIndex].getPower(area))
    }
    for (const cardIndex of area.managementSlot) {
        power = power + Math.floor(cardList[cardIndex].getPower(area) / 5)
    }
    return power
}

export const getAreaManagement = (area: Area, cardList: Card[]) => {
    let management = Math.floor(area.human / HUMAN_UNIT_VALUE)
    for (const cardIndex of area.managementSlot) {
        management = management + Math.floor(cardList[cardIndex].getManagement(area))
    }
    for (const cardIndex of area.powerSlot) {
        management = management + Math.floor(cardList[cardIndex].getManagement(area) / 5)
    }
    return management
}
