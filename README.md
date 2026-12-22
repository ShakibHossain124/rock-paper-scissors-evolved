# Rock Paper Scissors Evolved

A customizable, one-player Rock Paper Scissors game built with React, TypeScript, Vite, and Tailwind CSS.

The game extends the traditional Rock Paper Scissors experience by allowing players to customize the number, names, and order of moves while maintaining a balanced, nontransitive winning system.

**Live Demo:** [https://rockpaperscissorsevolved.vercel.app/](https://rockpaperscissorsevolved.vercel.app/)

## Features

- Play without registration or authentication.
- Starts with the classic Rock, Paper, Scissors configuration.
- Customize the game by adding, renaming, removing, and reordering moves.
- Supports any odd number of moves greater than or equal to 3.
- Automatically generates random names for newly added moves.
- Drag and drop to change the order of moves.
- Determines the winner using a circular, nontransitive rules system.
- Uses HMAC-SHA256 to commit to the computer's move before the player makes a selection.
- Reveals and verifies the computer's move after the player chooses.
- Responsive interface built with Tailwind CSS.

## Game Rules

### 1. Default Configuration

The game starts with three moves:

1. Rock
2. Paper
3. Scissors

The traditional rules apply:

- Rock beats Scissors.
- Scissors beat Paper.
- Paper beats Rock.
- Selecting the same move results in a draw.

### 2. Custom Moves and Winning Rules

Players can customize the game through the **Game Settings** dialog.

They can:

- Add new moves.
- Rename existing moves.
- Remove moves.
- Reorder moves using drag and drop.

The number of moves must always be odd and at least 3. Move names must also be unique and non-empty.

The order of moves determines the winning relationships.

### 3. How the Circular Rules Work

For an odd number of moves, each move beats exactly half of the other moves.

A move beats the moves immediately preceding it in the circular order. The order wraps around, so the first move also follows the last move.

For example, consider five moves:

| Index | Move |
|:-----:|:----:|
| 0 | A |
| 1 | B |
| 2 | C |
| 3 | D |
| 4 | E |

The winning relationships are:

- A beats D and E.
- B beats E and A.
- C beats A and B.
- D beats B and C.
- E beats C and D.

The remaining relationships work in the opposite direction.

This creates a nontransitive system: there is no universally strongest move because every move has both moves it beats and moves that beat it.
