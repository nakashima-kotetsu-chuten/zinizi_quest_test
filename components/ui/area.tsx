'use client';

import React from "react";
import { GoldType, ManaType, HumanType } from "@/types/resource"
import { useAreaListStore } from "@/store/area_list";
import { useCardListStore } from "@/store/card_list";
import { useResourceStore } from "@/store/resource";
import CardUi from "@/components/ui/card"
import Button from "@/components/ui/button"
import { getAreaManagement, getAreaPower } from "@/utils/area";
import ResourceUi from "@/components/ui/resource"
import { HUMAN_UNIT_VALUE } from "@/types/balance_const"

type AreaProps = {
  areaIndex: number;
};

const AreaUi: React.FC<AreaProps> = ({ areaIndex }) => {
    const area = useAreaListStore((state) => state.areaList[areaIndex])
    const updateArea = useAreaListStore((state) => state.updateArea)
    const cardList = useCardListStore((state) => state.cardList)
    const resources = useResourceStore((state) => state.resources)
    const setResources = useResourceStore((state) => state.setResources)
    return (
        <div
            style={{
                border: "1px solid #ccc",
                borderRadius: 8,
                padding: 16,
                margin: 8,
                background: "#fff",
                minWidth: 200,
            }}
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
                        <CardUi cardIndex={cardIndex} key={index} />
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
                        <CardUi cardIndex={cardIndex} key={index} />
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
