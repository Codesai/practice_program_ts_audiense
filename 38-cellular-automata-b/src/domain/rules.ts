import {Neighborhood} from "./Neighborhood";
import {Cell} from "./Cell";

export function rule30(neighborhood: Neighborhood): Cell {
    if (neighborhood.equals(new Neighborhood([0, 0, 1]))) {
        return 1;
    }
    if (neighborhood.equals(new Neighborhood([0, 1, 0]))) {
        return 1;
    }
    if (neighborhood.equals(new Neighborhood([0, 1, 1]))) {
        return 1;
    }
    if (neighborhood.equals(new Neighborhood([1, 0, 0]))) {
        return 1;
    }
    return 0;
}

export function rule90(neighborhood: Neighborhood): Cell {
    if (neighborhood.equals(new Neighborhood([0, 0, 1]))) {
        return 1;
    }
    if (neighborhood.equals(new Neighborhood([0, 1, 1]))) {
        return 1;
    }
    if (neighborhood.equals(new Neighborhood([1, 0, 0]))) {
        return 1;
    }
    if (neighborhood.equals(new Neighborhood([1, 1, 0]))) {
        return 1;
    }
    return 0;
}