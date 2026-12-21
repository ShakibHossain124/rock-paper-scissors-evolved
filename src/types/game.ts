export type GameResult = "WIN" | "LOSE" | "DRAW";

export interface RoundResult {
  playerMove: string;
  computerMove: string;
  result: GameResult;
}

export interface GameProof {
  roundId: string;
  computerIndex: number;
  secret: string;
  nonce: string;
  commitment: string;
}