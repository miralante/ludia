# Product — Ludia

> What Ludia is, what it offers and what it does not do. The principles of the suite are in
> [`spec.md`](spec.md), and who it is for, in [`accessibility.md`](accessibility.md): here is only what belongs
> to Ludia.
>
> 🌐 **Other language:** [Español](../es/producto.md)

## 1. What Ludia is

Ludia grew out of a chess project and now brings together eight adapted games: Tic-tac-toe, Connect four,
Battleship, Visual sudoku, Tetris, Dominoes, Checkers and Chess. Its purpose is for the person to **take part in a
game with rules**, alone or with someone, thanks to visual rules and simple actions.

The project and the hosting keep the earlier identifiers for continuity. Spanish is the editorial source and
English is a complete mirror.

## 2. The path through a game

Each game has three parts, visible and open from the start:

| Part | What the person does |
|---|---|
| **Rules** | Sees each rule with an example |
| **Exercises** | Practises one rule, with optional hints. The answer stays on screen until "Next" is pressed |
| **Play** | Plays a match |

- **Nothing is locked.** No part has to be finished to open another.
- The seven new games add up to 58 rules and 58 exercises. Chess has 14 topics, 29 exercises, 12 challenges and all
  its matches.
- Everything can be repeated and undone.

## 3. Matches

- **Opponent.** Turn-based matches are played against the device or between two people, except Battleship, which
  uses the device's opponent. Sudoku and Tetris are for one person.
- **Level.** The opponent has two levels when the game allows choosing. Chess keeps its original opponent.
- **Tetris without hurry.** It starts step by step. Automatic falling is optional, with two speeds and a pause, and
  it stops on leaving the game or changing tab. The goals of 5 or 10 rows are optional. It is the only exception to
  "no pressure", and the person chooses it.

## 4. Chess challenges

There are twelve optional challenges, also reachable from Home: four movement goals on 4 × 4, four paths and
captures on 6 × 6, and four king-protection situations on 8 × 8 with few pieces. See
[`mini-games.md`](mini-games.md).

- The first eight simplify the rules: one piece moves and the others stay still, with no turns, check or opponent.
  The way each piece moves and captures is the real one. The last four enforce check.
- The first group shows the destinations; after that they are optional. The person can ask for them, or for a hint,
  at any time.
- The hint looks for a path from the current position, and any valid path is accepted.
- There is no automatic adjustment based on what the app assumes the person can do.

## 5. What is saved

The match and the progress, per game. For the challenges, only the goal reached and whether a hint was used. Mistakes,
attempts, times and challenge moves are not saved.

Seeing the rules does not prove they are mastered, and solving an exercise does not prove it can be used outside. The
app claims neither.

## 6. Sound

There is no narration or speech synthesis. The short game sounds are optional, off at the start, and never replace
the visual confirmation.

## 7. What Ludia does not do

On top of the common limits ([`spec.md`](spec.md) §2):

| No | Why |
|---|---|
| Training to compete | The chess opponent is a very shallow search, meant as support |
| An arbiter, a clock or draws by agreement | They are not needed to learn and take part |
| Every tournament rule of chess | It includes special rules, checkmate, stalemate, common material draws, repetition and the 50- and 75-move rules. Draws are claimed in a position already reached, not before an announced move, and not every dead position is detected |
| Therapeutic promises or diagnoses | The support guide proposes observing, not assessing |
| Claiming easy read or effectiveness without checking | It has to be validated with people first |
| Public scores or random rewards | Pressure |
