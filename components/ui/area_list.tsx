'use client';

import React, { useState } from "react";
import { GoldType, ManaType, HumanType, ResourceType, subtractResources, checkSubtractResources } from "@/types/resource"
import { useAreaListStore, AreaListStore } from "@/store/area_list";
import { useCardListStore, CardListStore } from "@/store/card_list";
import { useResourceStore, ResourceStore } from "@/store/resource";
import Button from "@/components/ui/button"
import { getAreaManagement, getAreaPower } from "@/utils/area";
import ResourceUi from "@/components/ui/resource"
import { HUMAN_UNIT_VALUE } from "@/types/balance_const"
import { ListCardUi } from "@/components/ui/card"
import { addAreaCost, Area, RandomArea } from "@/types/area";
import AreaUi from "@/components/ui/area"

export default function AreaListUi() {
    const areaListState = useAreaListStore((state: AreaListStore) => state.areaList)
    const addArea = useAreaListStore((state: AreaListStore) => state.addArea)
    const [name, setName] = useState("")
    const resources = useResourceStore((state: ResourceStore) => state.resources)
    const setResources = useResourceStore((state: ResourceStore) => state.setResources)

    const cost = addAreaCost(areaListState.length)
    const addAreaAction = () => {
        if (!checkSubtractResources(resources, cost)) {
            return
        }
        setResources(subtractResources(resources, cost))
        const area = RandomArea(name || `名もなき土地`, 1)
        addArea(area)
        setName("")
    }
    return (
        <div className="flex flex-wrap gap-2">
            {areaListState.map((area, index) => (
                <AreaUi className="w-1/4" areaIndex={index} key={index}/>
            ))}
            <div className="w-1/4 border border-gray-300 rounded-md p-4 m-4 bg-white min-w-64">
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="エリアを命名" className="border border-gray-300 rounded-md p-2 m-2" />
                <ResourceUi resources={cost} />
                <Button onClick={addAreaAction}>add area</Button>
            </div>
        </div>
    );
}
