'use client';

import React, { useEffect } from "react";
import { useCardListStore, CardListStore } from "@/store/card_list"
import { useShopStore, ShopStore } from "@/store/shop";
import { usePlayerStore, PlayerStore } from "@/store/player";
import { useResourceStore, ResourceStore } from "@/store/resource";
import { Card } from "@/types/card";
import { subtractResources, checkSubtractResources } from "@/types/resource";
import Button from "@/components/ui/button";
import ResourceUi from "@/components/ui/resource";


type ShopCardProps = {
    shopCardIndex: number;
};

const ShopCardUi: React.FC<ShopCardProps> = ({ shopCardIndex }: ShopCardProps) => {
    const card = useShopStore((state: ShopStore) => state.shopCardList[shopCardIndex])
    const removeShopCard = useShopStore((state: ShopStore) => state.removeShopCard)
    const addCard = useCardListStore((state: CardListStore) => state.addCard)
    const resources = useResourceStore((state: ResourceStore) => state.resources)
    const setResources = useResourceStore((state: ResourceStore) => state.setResources)

    const buyCard = () => {
        if (!checkSubtractResources(resources, card.getCost())) {
            return
        }
        setResources(subtractResources(resources, card.getCost()))
        removeShopCard(shopCardIndex)
        addCard(card)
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
            <p>
                <strong>cost:</strong>
            </p>
            <ResourceUi resources={card?.getCost()} />
            <Button onClick={buyCard}>Buy Card</Button>
        </div>
    );
};

export default function ShopCardListUi() {
    const shopCardListState = useShopStore((state: ShopStore) => state.shopCardList)
    const resetShopCard = useShopStore((state: ShopStore) => state.resetShopCard)
    const playerLevelInfo = usePlayerStore((state: PlayerStore) => state.levelInfo)
    const resources = useResourceStore((state: ResourceStore) => state.resources)
    const setResources = useResourceStore((state: ResourceStore) => state.setResources)

    const resetShopCardAction = () => {
        const shopResetCost = playerLevelInfo?.getShopResetCost()
        if (!shopResetCost) {
            return
        }
        if (!checkSubtractResources(resources, shopResetCost)) {
            return
        }
        setResources(subtractResources(resources, shopResetCost))
        resetShopCard(playerLevelInfo?.shopCardLevel ?? 0, playerLevelInfo?.shopCardCount ?? 0)
    }

    useEffect(() => {
        resetShopCard()
    }, [])
    return (
        <div className="border-2 border-gray-300 rounded-md p-2">
            <div className="flex flex-wrap gap-2">
                {shopCardListState.map((shopCard: Card, shopCardIndex: number): React.ReactNode => (
                    <ShopCardUi shopCard={shopCard} shopCardIndex={shopCardIndex} key={shopCardIndex}/>
                ))}
            </div>
            <Button onClick={resetShopCardAction}>
                <p>Reset Shop Card</p>
                {playerLevelInfo && playerLevelInfo.getShopResetCost() && <ResourceUi resources={playerLevelInfo.getShopResetCost()} />}
            </Button>
        </div>
    );
}
