'use client';

import React from "react";
import { GoldType, ManaType, HumanType, subtractResources, checkSubtractResources } from "@/types/resource"
import { HUMAN_UNIT_VALUE } from "@/types/balance_const"
import { AreaListStore, useAreaListStore } from "@/store/area_list";
import { CardListStore, useCardListStore } from "@/store/card_list";
import { ResourceStore, useResourceStore } from "@/store/resource";
import { getAreaManagement, getAreaPower } from "@/utils/area";
import Button from "@/components/ui/button"
import ResourceUi from "@/components/ui/resource"
import { ListCardUi } from "@/components/ui/card"
import { getAreaLevelUpCost } from "@/types/area";


type AreaProps = {
  areaIndex: number;
};

const AreaUi: React.FC<AreaProps> = ({ areaIndex }: AreaProps) => {
    const area = useAreaListStore((state: AreaListStore) => state.areaList[areaIndex])
    const updateArea = useAreaListStore((state: AreaListStore) => state.updateArea)
    const cardList = useCardListStore((state: CardListStore) => state.cardList)
    const resources = useResourceStore((state: ResourceStore) => state.resources)
    const setResources = useResourceStore((state: ResourceStore) => state.setResources)

    const levelUpAction = () => {
        const cost = getAreaLevelUpCost(area.level)
        if (checkSubtractResources(resources, cost)) {
            const newResources = subtractResources(resources, cost)
            setResources(newResources)
            area.level_up(1)
            updateArea(areaIndex, area)
        }
    }
    return (
        <div
            className="border border-gray-300 rounded-md p-4 m-4 bg-white min-w-64"
        >
            <p>
                <strong>name:</strong> {area.name}
            </p>
            {/* <p>
                <strong>image:</strong> {area.image}
            </p>            
            <p>
                <strong>description:</strong> {area.description}
            </p>             */}
            <p>
                <strong>level:</strong> {area.level}
            </p>
            <div>
                <ResourceUi resources={getAreaLevelUpCost(area.level)} />
                <Button onClick={levelUpAction}>Level Up</Button>
            </div>
            <p>
                <strong>Power/Management:</strong> {area.unitPower} / {area.unitManagement} ({getAreaPower(area, cardList)}) / ({getAreaManagement(area, cardList)})
            </p>
            
            <p>
                <strong>reward:</strong>
            </p>
            <ResourceUi resources={area.reward} />

            <p>
                <strong>goodness:</strong> {area.goodness}
            </p>

            <p>
                <strong>human:</strong> {area.human}
                <Button onClick={() => {
                    if (resources.get(HumanType) < HUMAN_UNIT_VALUE) {
                        return
                    }
                    setResources(new Map(resources).set(HumanType, resources.get(HumanType) - HUMAN_UNIT_VALUE))
                    area.human = area.human + HUMAN_UNIT_VALUE
                    updateArea(areaIndex, area)
                }}>[+]</Button>
                <Button onClick={() => {
                    if (area.human < HUMAN_UNIT_VALUE) {
                        return
                    }
                    setResources(new Map(resources).set(HumanType, resources.get(HumanType) + HUMAN_UNIT_VALUE))
                    area.human = area.human - HUMAN_UNIT_VALUE
                    updateArea(areaIndex, area)
                }}>[-]</Button>
            </p>
            
            <p>
                <strong>powerSlot:</strong> {area.powerSlot.length} / {area.powerSlotLimit}
            </p>
            <div>
                {area.powerSlot.map((cardIndex, index) => (
                    <div key={index}>
                        <ListCardUi cardIndex={cardIndex} key={index} isLevelUp={true} />
                        <Button onClick={() => {
                            area.removePowerSlot(index)
                            console.log("remove powerSlot", area)
                            updateArea(areaIndex, area)
                        }}>remove</Button>
                    </div>
                ))}
            </div>

            <p>
                <strong>managementSlot:</strong> {area.managementSlot.length} / {area.managementSlotLimit}
            </p>
            <div>
                {area.managementSlot.map((cardIndex, index) => (
                    <div key={index}>
                        <ListCardUi cardIndex={cardIndex} key={index} isLevelUp={true} />
                        <Button onClick={() => {
                            area.removeManagementSlot(index)
                            console.log("remove managementSlot", area)
                            updateArea(areaIndex, area)
                        }}>remove</Button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AreaUi;
