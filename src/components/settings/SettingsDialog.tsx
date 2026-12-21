
import { useState } from "react";
import { generateMoveName } from "../../lib/moveNames";
import { validateMoves } from "../../lib/game";

interface SettingsDialogProps {
    moves: string[];
    onSave: (moves: string[]) => void;
    onClose: () => void;
}

export default function SettingsDialog({
    moves,
    onSave,
    onClose,
}: SettingsDialogProps) {
    const [draftMoves, setDraftMoves] = useState([...moves]);
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

    function updateMove(index: number, value: string) {
        setDraftMoves(current =>
            current.map((move, i) => i === index ? value : move)
        );
    }

    function addMove() {
        setDraftMoves(current => [
            ...current,
            generateMoveName(current),
        ]);
    }

    function removeMove(index: number) {
        setDraftMoves(current =>
            current.filter((_, i) => i !== index)
        );
    }

    function moveItem(from: number, to: number) {
        if (from === to) return;

        setDraftMoves(current => {
            const updated = [...current];
            const [movedItem] = updated.splice(from, 1);
            updated.splice(to, 0, movedItem);
            return updated;
        });
    }

    function isDuplicate(index: number) {
        const currentName = draftMoves[index].trim().toLowerCase();

        if (!currentName) return false;

        return draftMoves.some(
            (move, i) =>
                i !== index &&
                move.trim().toLowerCase() === currentName
        );
    }

    const isValid = validateMoves(draftMoves);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl">

                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Game Settings</h2>

                    <button
                        onClick={onClose}
                        className="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-800 hover:text-white"
                        aria-label="Close settings"
                    >
                        ✕
                    </button>
                </div>

                <p className="mb-4 text-sm text-slate-400">
                    Customize your moves. Drag them to change their order.
                </p>

                <div className="max-h-80 space-y-2 overflow-y-auto">
                    {draftMoves.map((move, index) => (
                        <div key={index}>
                            <div
                                draggable
                                onDragStart={() => setDraggedIndex(index)}
                                onDragOver={event => event.preventDefault()}
                                onDrop={() => {
                                    if (draggedIndex !== null) {
                                        moveItem(draggedIndex, index);
                                    }
                                    setDraggedIndex(null);
                                }}
                                onDragEnd={() => setDraggedIndex(null)}
                                className={`flex items-center gap-2 rounded-xl border bg-slate-800 p-3 ${draggedIndex === index
                                        ? "opacity-40 border-slate-700"
                                        : isDuplicate(index) || !move.trim()
                                            ? "border-red-500"
                                            : "border-slate-700"
                                    }`}
                            >
                                <span
                                    className="cursor-grab select-none text-xl text-slate-500"
                                    title="Drag to reorder"
                                >
                                    ⠿
                                </span>

                                <input
                                    value={move}
                                    onChange={event => updateMove(index, event.target.value)}
                                    className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-indigo-500"
                                    aria-label={`Move ${index + 1} name`}
                                />

                                <button
                                    onClick={() => removeMove(index)}
                                    disabled={draftMoves.length <= 3}
                                    className="rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
                                    title="Remove move"
                                >
                                    Remove
                                </button>
                            </div>

                            {isDuplicate(index) && (
                                <p className="ml-12 mt-1 text-xs text-red-400">
                                    This name is already being used.
                                </p>
                            )}

                            {!move.trim() && (
                                <p className="ml-12 mt-1 text-xs text-red-400">
                                    Move name cannot be empty.
                                </p>
                            )}
                        </div>
                    ))}
                </div>

                <button
                    onClick={addMove}
                    className="mt-4 w-full rounded-xl border border-dashed border-indigo-500/60 px-4 py-3 font-semibold text-indigo-300 hover:bg-indigo-500/10"
                >
                    + Add Move
                </button>

                <div className="mt-4 text-sm">
                    <p className="text-slate-400">
                        Current configuration: {draftMoves.length} moves
                    </p>

                    {!isValid && (
                        <p className="mt-2 text-red-400">
                            Use an odd number of at least 3 moves, with unique, non-empty names.
                        </p>
                    )}
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="rounded-xl px-5 py-3 text-slate-300 hover:bg-slate-800"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={() => onSave(draftMoves.map(move => move.trim()))}
                        disabled={!isValid}
                        className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Save Settings
                    </button>
                </div>
            </div>
        </div>
    );
}
