import {Neighborhood} from "../../src/domain/Neighborhood";

import {rule30} from "../../src/domain/rules";

describe('rule30', () => {
    it.each([
        [new Neighborhood([0,0,0]), 0],
        [new Neighborhood([0,0,1]), 1],
        [new Neighborhood([0,1,0]), 1],
        [new Neighborhood([0,1,1]), 1],
        [new Neighborhood([1,0,0]), 1],
        [new Neighborhood([1,0,1]), 0],
        [new Neighborhood([1,1,0]), 0],
        [new Neighborhood([1,1,1]), 0],
    ])('Evolves neighborhood [%s] to cell %s', (original, expected:number) => {
        expect(rule30(original)).toBe(expected);
    });
});