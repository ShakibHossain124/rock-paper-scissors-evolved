
import { useState } from "react";
import {
  DEFAULT_MOVES,
  generateComputerMove,
  getWinner,
} from "./lib/game";
import {
  createGameProof,
  verifyGameProof,
} from "./lib/hmac";
import type { GameProof, GameResult } from "./types/game";
import ProofDetails from "./components/game/ProofDetails";
import SettingsDialog from "./components/settings/SettingsDialog";

function App() {
  const [moves, setMoves] = useState(DEFAULT_MOVES);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [playerMove, setPlayerMove] = useState<number | null>(null);
  const [computerMove, setComputerMove] = useState<number | null>(null);
  const [result, setResult] = useState<GameResult | null>(null);
  const [proof, setProof] = useState<GameProof | null>(null);
  const [verified, setVerified] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  async function startRound() {
    setLoading(true);

    setPlayerMove(null);
    setComputerMove(null);
    setResult(null);
    setProof(null);
    setVerified(null);

    try {
      const computerIndex = generateComputerMove(moves.length);
      const newProof = await createGameProof(computerIndex);

      setProof(newProof);
    } catch (error) {
      console.error("Could not start round:", error);
    } finally {
      setLoading(false);
    }
  }

  async function chooseMove(index: number) {
    if (!proof || playerMove !== null || loading) return;

    setPlayerMove(index);
    setComputerMove(proof.computerIndex);

    setResult(
      getWinner(index, proof.computerIndex, moves.length)
    );

    try {
      const isVerified = await verifyGameProof(proof);
      setVerified(isVerified);
    } catch (error) {
      console.error("Verification failed:", error);
      setVerified(false);
    }
  }

  function saveSettings(newMoves: string[]) {
    setMoves(newMoves);

    setProof(null);
    setPlayerMove(null);
    setComputerMove(null);
    setResult(null);
    setVerified(null);

    setSettingsOpen(false);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-center text-4xl font-bold">
          Rock Paper Scissors Evolved
        </h1>

        <p className="mb-6 text-center text-sm text-slate-500">
          Each move beats the previous half of the moves in circular order.
          The order determines the rules!
        </p>

        {(!proof || result !== null) && (
          <div className="mb-8 text-center">
            <button
              onClick={() => setSettingsOpen(true)}
              className="rounded-lg border border-slate-700 px-5 py-2 text-slate-300 hover:bg-slate-800"
            >
              ⚙ Game Settings
            </button>
          </div>
        )}

        {!proof && (
          <div className="text-center">
            <button
              onClick={startRound}
              disabled={loading}
              className="rounded-xl bg-indigo-600 px-8 py-3 font-semibold hover:bg-indigo-500 disabled:opacity-50"
            >
              {loading ? "Preparing round..." : "Start Game"}
            </button>
          </div>
        )}

        {proof && playerMove === null && (
          <section>
            <div className="mb-6 rounded-xl border border-slate-700 bg-slate-900 p-4">
              <p className="mb-2 text-sm font-semibold text-indigo-300">
                Computer's commitment
              </p>

              <p className="mb-2 text-sm text-slate-400">
                The computer has already committed to its move.
                It will reveal the move after you choose.
              </p>

              <code className="block break-all text-xs text-slate-300">
                {proof.commitment}
              </code>
            </div>

            <p className="mb-5 text-center text-lg">
              Choose your move
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {moves.map((move, index) => (
                <button
                  key={`${move}-${index}`}
                  onClick={() => chooseMove(index)}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-6 py-4 text-lg font-semibold hover:border-indigo-400 hover:bg-slate-700"
                >
                  {move}
                </button>
              ))}
            </div>
          </section>
        )}

        {result && computerMove !== null && (
          <section className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-6 text-center">
            <p className="text-slate-400">Your move</p>

            <p className="mb-5 text-2xl font-bold">
              {moves[playerMove!]}
            </p>

            <p className="text-slate-400">Computer's move</p>

            <p className="mb-6 text-2xl font-bold">
              {moves[computerMove]}
            </p>

            <h2
              className={`mb-6 text-3xl font-bold ${result === "WIN"
                ? "text-green-400"
                : result === "LOSE"
                  ? "text-red-400"
                  : "text-yellow-400"
                }`}
            >
              {result === "WIN"
                ? "You Win!"
                : result === "LOSE"
                  ? "You Lose!"
                  : "It's a Draw!"}
            </h2>

            <div className="mb-6 rounded-xl bg-slate-800 p-4">
              {verified === null ? (
                <p className="text-slate-300">
                  Verifying computer's move...
                </p>
              ) : verified ? (
                <p className="font-semibold text-green-400">
                  ✓ Verification successful
                </p>
              ) : (
                <p className="font-semibold text-red-400">
                  ✕ Verification failed
                </p>
              )}

              <p className="mt-1 text-sm text-slate-400">
                {verified
                  ? "The computer's move matches its original commitment."
                  : verified === false
                    ? "The computer's move could not be verified."
                    : "Checking that the computer did not change its move."}
              </p>
            </div>

            {proof && verified !== null && (
              <ProofDetails
                proof={proof}
                computerMove={moves[computerMove]}
                verified={verified}
              />
            )}

            <button
              onClick={startRound}
              disabled={loading}
              className="mt-6 rounded-xl bg-indigo-600 px-8 py-3 font-semibold hover:bg-indigo-500 disabled:opacity-50"
            >
              Play Again
            </button>
          </section>
        )}

        {settingsOpen && (
          <SettingsDialog
            moves={moves}
            onSave={saveSettings}
            onClose={() => setSettingsOpen(false)}
          />
        )}
      </div>
    </main>
  );
}

export default App;
