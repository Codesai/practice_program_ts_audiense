import {rule30, rule90} from "../../src/domain/rules";
import {AutomataState} from "../../src/domain/Automata";
import {anAutomata} from "../helpers/AutomataBuilder";

describe('Cellular Automata', () => {
    describe('evolution', () => {
        it('uses a rule to evolve a one cell automata 0 steps', () => {
            const initialState: AutomataState = [0];
            const automata = anAutomata().withInitialState(initialState).build();

            const result = automata.evolve(rule90, 0);

            expect(result).toEqual(anAutomata().withHistory([initialState]).build());
        });

        it.each([
            [[0], [0]],
            [[1], [1]]
        ])('uses rule30 to evolve a one cell automata 1 step',
            (initialState: AutomataState, expectedFinalState: AutomataState) => {
                const automata = anAutomata().withInitialState(initialState).build();

                const result = automata.evolve(rule30, 1);

                expect(result).toEqual(anAutomata().withHistory([initialState, expectedFinalState]).build());
            }
        );

        it('uses rule30 to evolve several cells 1 step', () => {
            const initialState: AutomataState = [0, 1, 1];
            const automata = anAutomata().withInitialState(initialState).build();

            const result = automata.evolve(rule30, 1);

            expect(result).toEqual(anAutomata().withHistory([initialState, [1, 1, 0]]).build());
        });

        it('uses rule90 to evolve the automata 1 step', () => {
            const initialState: AutomataState = [0];
            const automata = anAutomata().withInitialState(initialState).build();

            const result = automata.evolve(rule90, 1);

            expect(result).toEqual(anAutomata().withHistory([initialState, [0],]).build());
        });

    });
});
