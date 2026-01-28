'use client';

import React, { useState } from "react";
import { GoldType, ManaType, HumanType, ResourceType } from "@/types/resource"
import { useAreaListStore, AreaListStore } from "@/store/area_list";
import { useCardListStore, CardListStore } from "@/store/card_list";
import { useResourceStore, ResourceStore } from "@/store/resource";
import Button from "@/components/ui/button"
import { getAreaManagement, getAreaPower } from "@/utils/area";
import ResourceUi from "@/components/ui/resource"
import { HUMAN_UNIT_VALUE } from "@/types/balance_const"
import { ListCardUi } from "@/components/ui/card"

type AreaProps = {
  areaIndex: number;
};

const AreaUi: React.FC<AreaProps> = ({ areaIndex }: AreaProps) => {
    const area = useAreaListStore((state: AreaListStore) => state.areaList[areaIndex])
    const updateArea = useAreaListStore((state: AreaListStore) => state.updateArea)
    const cardList = useCardListStore((state: CardListStore) => state.cardList)
    const resources = useResourceStore((state: ResourceStore) => state.resources)
    const setResources = useResourceStore((state: ResourceStore) => state.setResources)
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
                        <ListCardUi cardIndex={cardIndex} key={index} />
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
                        <ListCardUi cardIndex={cardIndex} key={index} />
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

export default function AreaListUi() {
    const areaListState = useAreaListStore((state) => state.areaList)
    return (
        <div className="flex flex-wrap gap-2">
            {areaListState.map((area, index) => (
                <AreaUi className="w-1/4" areaIndex={index} key={index}/>
            ))}
        </div>
    );
}
