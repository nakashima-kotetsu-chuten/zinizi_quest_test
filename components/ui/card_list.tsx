'use client';

import React from "react";
import { useState } from "react"
import { useCardListStore } from "@/store/card_list"
import { useAreaListStore } from "@/store/area_list";


type CardProps = {
    cardIndex: number;
    isAddToArea?: boolean;
};

const CardUi: React.FC<CardProps> = ({ cardIndex, isAddToArea = false }) => {
    const card = useCardListStore((state) => state.cardList[cardIndex])
    const areaListState = useAreaListStore((state) => state.areaList)
    const updateArea = useAreaListStore((state) => state.updateArea)
    const [areaIndex, setAreaIndex] = useState(0)
    const [slotType, setSlotType] = useState("power")

    const addToArea = () => {
        const area = areaListState[areaIndex]
        if (slotType === "power") {
            area.setPowerSlot(cardIndex)
        } else {
            area.setManagementSlot(cardIndex)
        }
        updateArea(areaIndex, area)
    }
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
            <h3>{card?.name}</h3>
            {/* <p>
                <strong>image:</strong> {card?.image}
            </p>            
            <p>
                <strong>description:</strong> {card?.description}
            </p>             */}
            <p>
                <strong>level:</strong> {card?.level}
            </p>            
            <p>
                <strong>power:</strong> {card?.power}
            </p>            
            <p>
                <strong>management:</strong> {card?.management}
            </p>            
            <p>
                <strong>goodness:</strong> {card?.goodness}
            </p>            
            <p>
                <strong>vector:</strong> {card?.vector}
            </p>            
            <p>
                <strong>health:</strong> {card?.health}
            </p>
            {isAddToArea && (
                <div>
                    <select onChange={(e) => setAreaIndex(parseInt(e.target.value))}>
                        {areaListState.map((area, index) => (
                            <option key={index} value={index}>Area {index}</option> 
                        ))}
                    </select>
                    <select onChange={(e) => setSlotType(e.target.value)}>
                    <option value="power">Power</option>
                        <option value="management">Management</option>
                    </select>
                    <button onClick={addToArea}>Add to Area</button>
                </div>
            )}
            {/* this.growth = growth;

            this.id = id;
            this.evaluation = evaluation; */}
        </div>
    );
};

export default function CardListUi() {
    const cardListState = useCardListStore((state) => state.cardList)
    const areaListState = useAreaListStore((state) => state.areaList)

    let cardIndexList: number[] = cardListState.map((card, index) => {
        return index
    })
    cardIndexList = cardIndexList.filter((index) => {
        return !areaListState.some((area) => area.powerSlot.includes(index) ||  area.managementSlot.includes(index))
    })

    return (
        <div className="flex flex-wrap gap-2">
            {cardIndexList.map((index) => (
                <CardUi className="w-1/4" cardIndex={index} key={index} isAddToArea={true}/>
            ))}
        </div>
    );
}
