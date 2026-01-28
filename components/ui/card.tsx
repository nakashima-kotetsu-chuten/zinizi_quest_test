'use client';

import React, { useState } from "react";
import { Card } from "@/types/card"
import { useCardListStore, CardListStore } from "@/store/card_list";
import { useAreaListStore, AreaListStore } from "@/store/area_list";

type CardProps = {
  card: Card;
};

export const CardUi: React.FC<CardProps> = ({ card }: CardProps) => {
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
            {/* this.growth = growth;

            this.id = id;
            this.evaluation = evaluation; */}
        </div>
    );
};


type ListCardProps = {
    cardIndex: number;
    isAddToArea?: boolean;
};

export const ListCardUi: React.FC<ListCardProps> = ({ cardIndex, isAddToArea = false }: ListCardProps) => {
    const card = useCardListStore((state: CardListStore) => state.cardList[cardIndex])
    const areaListState = useAreaListStore((state: AreaListStore) => state.areaList)
    const updateArea = useAreaListStore((state: AreaListStore) => state.updateArea)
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

export default CardUi;
