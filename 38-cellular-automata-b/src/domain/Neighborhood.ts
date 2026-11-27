export class Neighborhood {
    readonly cells: number[];

    constructor(cells: number[]) {
        this.cells = cells;
    }

    equals(neighborhood: Neighborhood): boolean {
        const firstCellEqual = this.cells[0] === neighborhood.cells[0];
        const secondCellEqual = this.cells[1] === neighborhood.cells[1];
        const thirdCellEqual = this.cells[2] === neighborhood.cells[2];
        return firstCellEqual && secondCellEqual && thirdCellEqual;
    }

    toString(): string {
        return this.cells.toString();
    }
}