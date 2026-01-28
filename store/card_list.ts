import { create } from "zustand";
import { Card } from "@/types/card";

export interface CardListStore {
  cardList: Card[];
  addCard: (card: Card) => void;
  removeCard: (index: number) => void;
  updateCard: (index: number, card: Card) => void;
}

export const useCardListStore = create<CardListStore>((set) => ({
  cardList: [], // 管理したい状態
  addCard: (card: Card) => set((state: CardListStore) => {
    const newCardList = [...state.cardList, card]
    return { cardList: newCardList }
  }),
  removeCard: (index: number) => set((state: CardListStore) => {
    const newCardList = [...state.cardList]
    newCardList.splice(index, 1)
    return { cardList: newCardList }
  }),
  updateCard: (index: number, card: Card) => set((state: CardListStore) => {
    const newCardList = [...state.cardList]
    newCardList[index] = card
    return { cardList: newCardList }
  }),
}));
