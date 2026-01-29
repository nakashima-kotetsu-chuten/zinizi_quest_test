'use client';

import { Area } from "@/types/area"
import { ResourceType, GoldType, ManaType, HumanType } from "@/types/resource"
import { useAreaListStore } from "@/store/area_list"
import { useCardListStore } from "@/store/card_list"
import { useResourceStore } from "@/store/resource"
import { useCounterStore } from "@/store/counter"
import CardListUi from "@/components/ui/card_list";
import { CARD_LIST } from "@/types/card";
import ResourceUi from "@/components/ui/resource";
import { pastTurn } from "@/utils/area";
import { useEffect } from "react";
import { HUMAN_UNIT_VALUE } from "@/types/balance_const"
import AreaListUi from "@/components/ui/area_list"
import PlayerInfoUi from "@/components/ui/playerInfo"
import ShopCardListUi from "@/components/ui/shop"
import Button from "@/components/ui/button";

export default function Home() {
    const areaListState = useAreaListStore((state) => state.areaList)
    const addArea = useAreaListStore((state) => state.addArea)
    const cardListState = useCardListStore((state) => state.cardList)
    const addCard = useCardListStore((state) => state.addCard)
    const resources = useResourceStore((state) => state.resources)
    const setResources = useResourceStore((state) => state.setResources)
    const turn = useCounterStore((state) => state.turn)
    const increaseTurn = useCounterStore((state) => state.increaseTurn)
    const addTestArea = () => {
        const areaIndex = areaListState.length
        const resources = new Map<ResourceType, number>([
            [GoldType, 5],
            [ManaType, 2],
            [HumanType, 10]
        ]);
        const area = new Area(
            `Test Area ${areaIndex}`,
            1, 5, 5, 0, resources
        )
        addArea(area)
    }
    const addTestCard = () => {
        addCard(CARD_LIST[0])
        addCard(CARD_LIST[1])
        addCard(CARD_LIST[2])
    }
    const showState = () => {
        console.log("areaListState", areaListState)
        console.log("cardListState", cardListState)
    }
    const pastTurnAction = () => {
        const reward = pastTurn(areaListState, cardListState)
        console.log("reward", reward)
        const newResources = new Map<ResourceType, number>(resources)
        for (const [resource, value] of reward.entries()) {
            newResources.set(resource, (newResources.get(resource) || 0) + value)
        }
        increaseTurn()
        setResources(newResources)
    }
    const initResources = () => {
        const newResources = new Map<ResourceType, number>(resources)
        newResources.set(GoldType, 100)
        newResources.set(ManaType, 0)
        newResources.set(HumanType, HUMAN_UNIT_VALUE)
        setResources(newResources)
        addTestCard()
    }
    useEffect(() => {
        initResources();
    }, [])
    return (
        <div>
            <PlayerInfoUi />
            <ResourceUi resources={resources} isShowAll={true} />
            <ShopCardListUi />
            {/* <button onClick={addTestCard}>Add Test Card</button>
            <button onClick={addTestArea}>Add Test Area</button>
            <button onClick={showState}>Show State</button> */}
            <div className="border-2 border-gray-300 rounded-md p-2">
                <Button onClick={pastTurnAction}>
                    <p>Past Turn</p>
                </Button>
                <p>Turn: {turn}</p>
            </div>
            <CardListUi />
            <AreaListUi />
        </div>
    );
}
