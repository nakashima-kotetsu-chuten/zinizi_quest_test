'use client';

import React from "react";
import { useCardListStore, CardListStore } from "@/store/card_list"
import { useAreaListStore, AreaListStore } from "@/store/area_list";
import { ListCardUi } from "@/components/ui/card"
import { Card } from "@/types/card"
import { Area } from "@/types/area"

export default function CardListUi() {
    const cardListState = useCardListStore((state: CardListStore) => state.cardList)
    const areaListState = useAreaListStore((state: AreaListStore) => state.areaList)

    let cardIndexList: number[] = cardListState.map((card: Card, index: number) => {
        return index
    })
    cardIndexList = cardIndexList.filter((index: number) => {
        return !areaListState.some((area: Area) => area.powerSlot.includes(index) ||  area.managementSlot.includes(index))
    })

    return (
        <div className="flex flex-wrap gap-2">
            {cardIndexList.map((index: number) => (
                <ListCardUi className="w-1/4" cardIndex={index} key={index} isAddToArea={true} isLevelUp={true}/>
            ))}
        </div>
    );
}
