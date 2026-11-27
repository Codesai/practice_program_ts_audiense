import {Neighborhood} from "../../src/domain/Neighborhood";
import {rule90} from "../../src/domain/rules";

describe('rule90.', () => {
    it.each([
        [new Neighborhood([0,0,0]), 0],
        [new Neighborhood([0,0,1]), 1],
        [new Neighborhood([0,1,0]), 0],
        [new Neighborhood([0,1,1]), 1],
        [new Neighborhood([1,0,0]), 1],
        [new Neighborhood([1,0,1]), 0],
        [new Neighborhood([1,1,0]), 1],
        [new Neighborhood([1,1,1]), 0],
    ])('Evolves neighborhood[%s] to cell %s', (original, expected:number) => {
        expect(rule90(original)).toBe(expected);
    });
});
