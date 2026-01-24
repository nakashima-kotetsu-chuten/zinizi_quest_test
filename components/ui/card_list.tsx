'use client';

import { useCardListStore } from "@/store/card_list"
import { useAreaListStore } from "@/store/area_list";
import CardUi from "@/components/ui/card";


export default function Home() {
    const cardListState = useCardListStore((state) => state.cardList)
    const areaListState = useAreaListStore((state) => state.areaList)

    let cardIndexList: number[] = cardListState.map((card, index) => {
        return index
    })
    cardIndexList = cardIndexList.filter((index) => {
        return !areaListState.some((area) => area.powerSlot.includes(index) ||  area.managementSlot.includes(index))
    })

    return (
        <div>
            {cardIndexList.map((index) => (
                <CardUi cardIndex={index} key={index} isAddToArea={true}/>
            ))}
        </div>
    );
}
