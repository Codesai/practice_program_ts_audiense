import {Cell} from "./Cell";
import {Neighborhood} from "./Neighborhood";

export type AutomataState = Array<Cell>;

export class Automata {
    constructor(readonly history: Array<AutomataState>) {}

    evolve(rule: (neighborhood: Neighborhood) => Cell, steps: number): Automata {
        if (steps === 0) return this;

        const newState = this.extractNeighbourhoods().map(rule);
        return new Automata([
            ...this.history,
            newState
        ]);
    }

    private extractNeighbourhoods(): Array<Neighborhood> {
        const lastState = this.history[0];
        const neighbourhoodsToEvolve : Array<Neighborhood> = [];

        for(let i = 0; i<lastState.length; i++) {
            const isFirstCell =  i === 0;
            const isLastCell = i === lastState.length - 1;
            const fallbackValue = 0;


            const prevCell = isFirstCell ? fallbackValue : lastState[i - 1];
            const currentCell = lastState[i];
            const nextCell = isLastCell ? fallbackValue  : lastState[i + 1];
            neighbourhoodsToEvolve.push(new Neighborhood([prevCell, currentCell, nextCell]));
        }

        return neighbourhoodsToEvolve;
    }
}