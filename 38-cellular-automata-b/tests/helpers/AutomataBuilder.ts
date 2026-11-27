import {Automata, AutomataState} from "../../src/domain/Automata";

class AutomataBuilder {
    private history: Array<AutomataState>;

    constructor() {
        const initialState: AutomataState = [0];
        this.history = [initialState];
    }

    withInitialState(initialState: AutomataState): AutomataBuilder {
        this.history = [initialState, ...this.history.slice(1)];
        return this;
    }

    withHistory(history: Array<AutomataState>): AutomataBuilder {
        this.history = history;
        return this;
    }

    build(): Automata {
        return new Automata(this.history);
    }
}

export function anAutomata(): AutomataBuilder {
    return new AutomataBuilder();
}