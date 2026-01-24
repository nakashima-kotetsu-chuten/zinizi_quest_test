'use client';

import { useState, useEffect } from "react";
import { CARD_LIST } from "@/types/card"
import { Area } from "@/types/area"
import { Resources, ResourceType, GoldType, ManaType, HumanType } from "@/types/resource"
import { useAreaListStore } from "@/store/area_list"
import AreaUi from "@/components/ui/area";


export default function Home() {
    const areaListState = useAreaListStore((state) => state.areaList)
    const addArea = useAreaListStore((state) => state.addArea)

    const addTestArea = () => {
        const resources = new Map<ResourceType, number>([
            [GoldType, 5],
            [ManaType, 2],
            [HumanType, 10]
        ]);
        const area = new Area(
            1, 5, 5, 0, resources
        )
        area.setPowerSlot(CARD_LIST[0])
        area.setPowerSlot(CARD_LIST[1])
        area.setManagementSlot(CARD_LIST[2])
        addArea(area)
    }

    return (
        <div>
            <button onClick={addTestArea}>Add Test Area</button>
            {areaListState.map((area, index) => (
                <AreaUi areaIndex={index} key={index}/>
            ))}
        </div>
    );
}
