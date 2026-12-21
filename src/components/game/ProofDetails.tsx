
import type { GameProof } from "../../types/game";

interface ProofDetailsProps {
  proof: GameProof;
  computerMove: string;
  verified: boolean;
}

export default function ProofDetails({
  proof,
  computerMove,
  verified,
}: ProofDetailsProps) {
  return (
    <details className="mt-4 rounded-xl border border-slate-700 bg-slate-800">
      <summary className="cursor-pointer p-4 font-semibold hover:text-indigo-300">
        View verification proof
      </summary>

      <div className="space-y-4 border-t border-slate-700 p-4">
        <div>
          <p className="mb-1 text-sm text-slate-400">
            Original commitment (HMAC-SHA256)
          </p>
          <code className="block break-all rounded-lg bg-slate-950 p-3 text-xs text-slate-300">
            {proof.commitment}
          </code>
        </div>

        <div>
          <p className="text-sm text-slate-400">
            Revealed computer move
          </p>
          <p className="font-semibold">{computerMove}</p>
        </div>

        <div>
          <p className="mb-1 text-sm text-slate-400">
            Revealed secret
          </p>
          <code className="block break-all rounded-lg bg-slate-950 p-3 text-xs text-slate-300">
            {proof.secret}
          </code>
        </div>

        <div>
          <p className="mb-1 text-sm text-slate-400">
            Nonce
          </p>
          <code className="block break-all rounded-lg bg-slate-950 p-3 text-xs text-slate-300">
            {proof.nonce}
          </code>
        </div>

        <div className="rounded-lg bg-slate-950 p-3">
          <p className="mb-1 text-sm text-slate-400">
            Verification result
          </p>
          <p className={verified ? "font-semibold text-green-400" : "font-semibold text-red-400"}>
            {verified
              ? "The recalculated commitment matches the original."
              : "The recalculated commitment does not match."}
          </p>
        </div>
      </div>
    </details>
  );
}
