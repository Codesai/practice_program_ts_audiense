# Cellular Automata kata.

Development requires Node.js 22.18 or later in the 22.x series, or 24.11 or later.

## Description

Most of us have probably heard of Conway's Game of Life, but there are other cellular automata that are equally interesting. This kata explores elementary one-dimensional cellular automata: simple systems that can produce surprisingly complex patterns. 

There is a group of 256 one-dimensional cellular automata that are quite easy to simulate but still fun to observe. These CAs have a number of simple "rules" that define system behavior, like "If my neighbors are both active, I am inactive" and the like. The rules are all given numbers, but they're not sequential for historical reasons.

Each cellular automaton consists of a row of cells, each in one of two states: 0 (inactive) or 1 (active). At each step, every cell changes simultaneously according to a rule based on its own state and those of its immediate left and right neighbors.

There are 256 possible rules. Each rule specifies the next state of the center cell for all eight possible three-cell neighborhoods.

So to simulate these elementary cellular automata, you first need to construct a rule table. This table is a description of the changes that happen in each discreet step of time. 

For example, this is the table for the **Rule 30 automaton**:

    +-----------------------------------------------------------------+
    | Neighborhood    | 111 | 110 | 101 | 100 | 011 | 010 | 001 | 000 |
    +-----------------------------------------------------------------+
    | New Center Cell |  0  |  0  |  0  |  1  |  1  |  1  |  1  |  0  |
    +-----------------------------------------------------------------+

and this is the one for the **Rule 90 automaton**:

    +-----------------------------------------------------------------+
    | Neighborhood    | 111 | 110 | 101 | 100 | 011 | 010 | 001 | 000 |
    +-----------------------------------------------------------------+
    | New Center Cell |  0  |  1  |  0  |  1  |  1  |  0  |  1  |  0  |
    +-----------------------------------------------------------------+
  

## The kata

Implement the cellular automata in **TypeScript**. The examples below illustrate the expected behavior, but the API and internal design are up to you.

### 1. Evolving the automaton

Given a rule, an initial state (an array of `0`s and `1`s), and a number of evolution steps, return the sequence of states, **including the initial state**.

For this kata, treat cells outside the finite input row as inactive (`0`). The row keeps the same length at every step.

For example, evolving **Rule 90** for five steps given the initial state `[1, 1, 0, 1, 0, 1, 0]` should give the following result:

```typescript
[
  [1, 1, 0, 1, 0, 1, 0],
  [1, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 0, 0, 1, 0],
  [1, 0, 1, 1, 1, 0, 1],
  [0, 0, 1, 0, 1, 0, 0],
  [0, 1, 0, 0, 0, 1, 0],
]
```
                                           
### 2. Rendering the CA evolution.

Given **a list with the states of the celular automata for the given steps (including the initial one)** substitute the 0 with " " and the 1s with "X" and place each state in a different line.

For example:

This sequence of states:

```typescript
[
  [1, 1, 0, 1, 0, 1, 0],
  [1, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 0, 0, 1, 0]
]
```

should render as this string:

    xx x x 
    xx    x
    xxx  x 


If your program is ok, if you print the result of rendering the **Rule 90 automaton** evolution during 25 steps using the following input:

```typescript 
const cells = [...Array(49).fill(0), 1, ...Array(49).fill(0)];
```

    00000000000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000
    
you should obtain this [Serpinski triangle](https://en.wikipedia.org/wiki/Sierpinski_triangle):

                                                     x
                                                    x x
                                                   x   x
                                                  x x x x
                                                 x       x
                                                x x     x x
                                               x   x   x   x
                                              x x x x x x x x
                                             x               x
                                            x x             x x
                                           x   x           x   x
                                          x x x x         x x x x
                                         x       x       x       x
                                        x x     x x     x x     x x
                                       x   x   x   x   x   x   x   x
                                      x x x x x x x x x x x x x x x x
                                     x                               x
                                    x x                             x x
                                   x   x                           x   x
                                  x x x x                         x x x x
                                 x       x                       x       x
                                x x     x x                     x x     x x
                               x   x   x   x                   x   x   x   x
                              x x x x x x x x                 x x x x x x x x
                             x               x               x               x
                            x x             x x             x x             x x
                    
  
If you print the result of rendering the **Rule 30 automaton** evolution during 20 steps using the same input:

```typescript
const cells = [...Array(49).fill(0), 1, ...Array(49).fill(0)];
```

    00000000000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000
    
you should see this other figure:

                                                     x
                                                    xxx
                                                   xx  x
                                                  xx xxxx
                                                 xx  x   x
                                                xx xxxx xxx
                                               xx  x    x  x
                                              xx xxxx  xxxxxx
                                             xx  x   xxx     x
                                            xx xxxx xx  x   xxx
                                           xx  x    x xxxx xx  x
                                          xx xxxx  xx x    x xxxx
                                         xx  x   xxx  xx  xx x   x
                                        xx xxxx xx  xxx xxx  xx xxx
                                       xx  x    x xxx   x  xxx  x  x
                                      xx xxxx  xx x  x xxxxx  xxxxxxx
                                     xx  x   xxx  xxxx x    xxx      x
                                    xx xxxx xx  xxx    xx  xx  x    xxx
                                   xx  x    x xxx  x  xx xxx xxxx  xx  x
                                  xx xxxx  xx x  xxxxxx  x   x   xxx xxxx
