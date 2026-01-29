'use client';

import React, { useState } from "react";
import { Card } from "@/types/card"
import ResourceUi from "@/components/ui/resource";
import { getCardLevelUpCost } from "@/types/card";
import { useCardListStore, CardListStore } from "@/store/card_list";
import { useAreaListStore, AreaListStore } from "@/store/area_list";
import Button from "./button";
import { checkSubtractResources, subtractResources } from "@/types/resource";
import { useResourceStore } from "@/store/resource";
import { ResourceStore } from "@/store/resource";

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
    isLevelUp?: boolean;
};

export const ListCardUi: React.FC<ListCardProps> = ({ cardIndex, isAddToArea = false, isLevelUp = false }: ListCardProps) => {
    const card = useCardListStore((state: CardListStore) => state.cardList[cardIndex])
    const areaListState = useAreaListStore((state: AreaListStore) => state.areaList)
    const updateArea = useAreaListStore((state: AreaListStore) => state.updateArea)
    const resources = useResourceStore((state: ResourceStore) => state.resources)
    const setResources = useResourceStore((state: ResourceStore) => state.setResources)
    const updateCard = useCardListStore((state: CardListStore) => state.updateCard)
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

    const levelUpAction = () => {
        const cost = getCardLevelUpCost(card?.level)
        if (checkSubtractResources(resources, cost)) {
            subtractResources(resources, cost)
            card?.levelUp()
            setResources(subtractResources(resources, cost))
            updateCard(cardIndex, card)
        }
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
            {isLevelUp && (
                <div>
                    <ResourceUi resources={getCardLevelUpCost(card?.level)} />
                    <Button onClick={levelUpAction}>Level Up</Button>
                </div>
            )}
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
