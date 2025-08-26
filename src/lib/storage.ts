import { decryptToString, encryptString, EncryptedPayload, isEncryptedPayload } from "./crypto";

const STORAGE_PREFIX = "avaw";

function makeKey(key: string): string {
  return `${STORAGE_PREFIX}:${key}`;
}

export function savePlain(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  const data = JSON.stringify(value);
  localStorage.setItem(makeKey(key), data);
}

export function loadPlain<T = unknown>(key: string): T | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(makeKey(key));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function saveEncrypted(key: string, plaintext: string, password: string): Promise<void> {
  const payload = await encryptString(plaintext, password);
  savePlain(key, payload);
}

export async function loadDecrypted(key: string, password: string): Promise<string | null> {
  const payload = loadPlain(makeKey(key));
  // In case older data stored without prefix
  const candidate = payload ?? loadPlain(key);
  if (!candidate || !isEncryptedPayload(candidate)) return null;
  try {
    return await decryptToString(candidate as EncryptedPayload, password);
  } catch {
    return null;
  }
}

export function remove(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(makeKey(key));
}


