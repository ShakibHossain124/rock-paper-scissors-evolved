const MOVE_NAMES = [
  "Osiris",
  "Phoenix",
  "Borg",
  "Fire",
  "Shadow",
  "Thunder",
  "Venom",
  "Titan",
  "Blaze",
  "Frost",
  "Storm",
  "Nova",
  "Hydra",
  "Cosmos",
  "Inferno",
  "Vortex",
  "Oracle",
  "Zephyr",
  "Ragnar",
  "Mystic",
];

export function generateMoveName(existingMoves: string[]): string {
  const existing = new Set(
    existingMoves.map(move => move.trim().toLowerCase())
  );

  const available = MOVE_NAMES.filter(
    name => !existing.has(name.toLowerCase())
  );

  if (available.length > 0) {
    const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0]
      % available.length;

    return available[randomIndex];
  }

  let number = 2;

  while (existing.has(`Nova ${number}`.toLowerCase())) {
    number++;
  }

  return `Nova ${number}`;
}