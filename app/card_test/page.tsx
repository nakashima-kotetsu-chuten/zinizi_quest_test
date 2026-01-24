'use client'
import { Card, CARD_LIST } from "@/types/card"
import CardUi from "@/components/ui/card"
import CardList from "@/components/ui/card_list"
import { useCardListStore } from "@/store/card_list"


export default function Home() {
    const addCard = useCardListStore((state) => state.addCard)
    CARD_LIST.forEach((card) => {
        addCard(card)
    })
    

    return (
        <div>
            <CardList />
        </div>
    );
}
