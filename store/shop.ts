import { create } from "zustand";
import { Card, CARD_LIST } from "@/types/card";

export interface ShopStore {
  shopCardList: Card[];
  addShopCard: (shopCard: Card) => void;
  removeShopCard: (index: number) => void;
  resetShopCard: (level: number, count: number) => void;
}

export const useShopStore = create<ShopStore>((set) => ({
  shopCardList: [],
  addShopCard: (shopCard: Card) => set((state: ShopStore) => {
    const newShopCardList = [...state.shopCardList, shopCard]
    return { shopCardList: newShopCardList }
  }),
  removeShopCard: (index: number) => set((state: ShopStore) => {
    const newShopCardList = [...state.shopCardList]
    newShopCardList.splice(index, 1)
    return { shopCardList: newShopCardList }
  }),
  resetShopCard: (level: number, count: number) => set((state: ShopStore) => {
    const newShopCardList = CARD_LIST.filter((card) => card.level <= level).sort(() => Math.random() - 0.5).slice(0, count)
    for (const card of newShopCardList) {
      while (card.level < level) {
        card.levelUp()
      }
    }
    const shopCardList: Card[] = newShopCardList.map((card) => {
      return new Card(card.id, card.name, card.description, card.image, card.level, card.power, card.management, card.goodness, card.vector, card.growth, card.health, card.evaluation)
    })
    return { shopCardList: shopCardList }
  }),
}));
