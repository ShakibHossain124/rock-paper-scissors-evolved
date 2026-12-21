import type { GameProof } from "../types/game";

const encoder = new TextEncoder();

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);

  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }

  return bytes;
}

async function createHmac(
  secret: string,
  message: string
): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    fromHex(secret) as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message)
  );

  return toHex(new Uint8Array(signature));
}

function createRandomHex(byteLength: number): string {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
  return toHex(bytes);
}

export async function createGameProof(
  computerIndex: number
): Promise<GameProof> {
  const roundId = crypto.randomUUID();
  const secret = createRandomHex(32);
  const nonce = createRandomHex(16);

  const message = `${roundId}|${computerIndex}|${nonce}`;
  const commitment = await createHmac(secret, message);

  return {
    roundId,
    computerIndex,
    secret,
    nonce,
    commitment,
  };
}


export async function verifyCommitment(
  roundId: string,
  computerIndex: number,
  secret: string,
  nonce: string,
  commitment: string
): Promise<boolean> {
  const message = `${roundId}|${computerIndex}|${nonce}`;

  const recalculated = await createHmac(secret, message);

  return recalculated === commitment;
}

export async function verifyGameProof(
  proof: GameProof
): Promise<boolean> {
  return verifyCommitment(
    proof.roundId,
    proof.computerIndex,
    proof.secret,
    proof.nonce,
    proof.commitment
  );
}
