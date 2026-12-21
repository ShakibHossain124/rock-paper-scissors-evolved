import type { GameResult } from "../types/game";

export const DEFAULT_MOVES = [
  "Rock",
  "Paper",
  "Scissors",
];

export function validateMoves(moves: string[]): boolean {
  if (moves.length < 3 || moves.length % 2 === 0) {
    return false;
  }

  const normalized = moves.map(move => move.trim().toLowerCase());

  return (
    normalized.every(move => move.length > 0) &&
    new Set(normalized).size === normalized.length
  );
}

export function getWinner(
  playerIndex: number,
  computerIndex: number,
  totalMoves: number
): GameResult {
  if (playerIndex === computerIndex) {
    return "DRAW";
  }

  const difference =
    (playerIndex - computerIndex + totalMoves) % totalMoves;

  return difference <= (totalMoves - 1) / 2
    ? "WIN"
    : "LOSE";
}

export function generateComputerMove(totalMoves: number): number {
  if (!Number.isInteger(totalMoves) || totalMoves < 1) {
    throw new Error("Invalid number of moves");
  }

  const random = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / totalMoves) * totalMoves;

  do {
    crypto.getRandomValues(random);
  } while (random[0] >= limit);

  return random[0] % totalMoves;
}