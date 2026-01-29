import Card001 from "@/public/datas/cards/001.json"
import Card002 from "@/public/datas/cards/002.json"
import Card003 from "@/public/datas/cards/003.json"
import { Area } from "@/types/area";
import { MAX_CARD_LEVEL } from "@/types/balance_const";
import { Resources, GoldType, ManaType } from "@/types/resource";

export class Card {
    public readonly id: string;
    public readonly name: string;
    public readonly description: string;
    public readonly image: string;
    public level: number;
    public power: number;
    public management: number;
    public readonly goodness: number;
    public readonly vector: number;
    public readonly growth: CardGrouth;
    public readonly health: number;
    public readonly evaluation: number;


    constructor(
        id: string,
        name: string,
        description: string,
        image: string,
        level: number,
        power: number,
        management: number,
        goodness: number,
        vector: number,
        growth: CardGrouth,
        health: number,
        evaluation: number,
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.image = image;
        this.level = level;
        this.power = power;
        this.management = management;
        this.goodness = goodness;
        this.vector = vector;
        this.growth = growth;
        this.health = health;
        this.evaluation = evaluation;
    }

    getPower(area: Area): number {
        return this.power
    }
    
    getManagement(area: Area): number {
        return this.management
    }

    getCost(): Resources {
        return new Map([[GoldType, (2 ** this.level) * 5]]);
    }

    levelUp(power: number = 1, management: number = 1): void {
        if (this.level >= MAX_CARD_LEVEL) {
            return;
        }
        this.level++;
        const outerValance = power / (power + management);
        const innerValance = this.power / (this.power + this.management);
        const valance = outerValance * (this.growth.flex / 100) + innerValance * ((100 - this.growth.flex) / 100);

        console.log(this.growth.value, valance);
        this.power += Math.floor(this.growth.value * valance);
        this.management += Math.floor(this.growth.value * (1 - valance));
    }
}

export class CardGrouth {
    public readonly flex: number;
    public readonly value: number;

    constructor(flex: number, value: number) {
        this.flex = flex;
        this.value = value;
    }
}

export const importCardFromJson = (json: string): Card => {
    const card: any = JSON.parse(json);
    return new Card(
        card.id,
        card.name,
        card.description,
        card.image,
        card.level,
        card.power,
        card.management,
        card.goodness,
        card.vector,
        new CardGrouth(card.growth.flex, card.growth.value),
        card.health,
        card.evaluation,
    );
};

export const CARD_LIST: Card[] = [
    Card001,
    Card002,
    Card003,
].map((card) => {
    return importCardFromJson(JSON.stringify(card))
})


export const getCardLevelUpCost = (level: number): Resources => {
    const mana = 2 * level
    return new Map([[ManaType, mana]])
}
