import {
  GATE_EXT_KEY,
  LEGACY_GATE_KEY,
  PLACEMENT_KEY,
  loadGateState,
  loadPlacementState,
  loadSharedState,
  saveGateState,
  savePlacementState,
  saveSharedState
} from './vinsiosStore';
import { GateProgressState, PlacementState, SharedState } from '../types';

export const PIN_AUTH_KEY = 'vinsios_pin_auth_v1';
export const PIN_SESSION_KEY = 'vinsios_pin_unlocked_v1';
export const PIN_UNLOCK_AT_KEY = 'vinsios_pin_unlocked_at_v1';
export const PIN_GRACE_MS = 10 * 60 * 1000; // 10 minutes

export interface StoredPinAuth {
  salt: string;
  pinHash: string;
  createdAt: string;
}

interface SyncPayload {
  v: 1;
  s: string;
  h: string;
  gate?: GateProgressState;
  placement?: PlacementState;
  shared?: SharedState;
}

// Pure JS fallback hash so it works on http://192.168.x.x mobile LAN as well as https://
function fallbackHash(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

export async function hashPin(pin: string, salt: string): Promise<string> {
  const raw = `${salt}:${pin}:gate2027`;
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(raw);
      const buf = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 32);
    }
  } catch {
    // Fall through to deterministic JS hash
  }
  return `fb_${fallbackHash(raw)}`;
}

export function generateSalt(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function loadStoredPinAuth(): StoredPinAuth | null {
  try {
    const raw = localStorage.getItem(PIN_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.pinHash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function isSessionUnlocked(): boolean {
  try {
    if (sessionStorage.getItem(PIN_SESSION_KEY) === '1') {
      return true;
    }
    const rawTs = localStorage.getItem(PIN_UNLOCK_AT_KEY);
    if (!rawTs) return false;
    const ts = Number(rawTs);
    if (!Number.isFinite(ts)) return false;
    if (Date.now() - ts < PIN_GRACE_MS) {
      sessionStorage.setItem(PIN_SESSION_KEY, '1');
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function touchPinSession(): void {
  try {
    if (sessionStorage.getItem(PIN_SESSION_KEY) === '1') {
      localStorage.setItem(PIN_UNLOCK_AT_KEY, String(Date.now()));
    }
  } catch {
    // Ignore
  }
}

export function setSessionUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) {
      sessionStorage.setItem(PIN_SESSION_KEY, '1');
      localStorage.setItem(PIN_UNLOCK_AT_KEY, String(Date.now()));
    } else {
      sessionStorage.removeItem(PIN_SESSION_KEY);
      localStorage.removeItem(PIN_UNLOCK_AT_KEY);
    }
  } catch {
    // Ignore
  }
}

function encodeUtf8Base64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach(b => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeUtf8Base64(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
  const bin = atob(b64 + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildSyncKeyFromCurrentState(auth: StoredPinAuth, includeProgress = true): string {
  const payload: SyncPayload = {
    v: 1,
    s: auth.salt,
    h: auth.pinHash
  };
  if (includeProgress) {
    payload.gate = loadGateState();
    payload.placement = loadPlacementState();
    payload.shared = loadSharedState();
  }
  return `GATE27-${encodeUtf8Base64(JSON.stringify(payload))}`;
}

export async function createPinAndSyncKey(pin: string): Promise<{ auth: StoredPinAuth; syncKey: string }> {
  const salt = generateSalt();
  const pinHash = await hashPin(pin, salt);
  const auth: StoredPinAuth = {
    salt,
    pinHash,
    createdAt: new Date().toISOString()
  };
  localStorage.setItem(PIN_AUTH_KEY, JSON.stringify(auth));
  const syncKey = buildSyncKeyFromCurrentState(auth, true);
  setSessionUnlocked(true);
  return { auth, syncKey };
}

export async function verifyLocalPin(pin: string): Promise<boolean> {
  const auth = loadStoredPinAuth();
  if (!auth) return false;
  const candidate = await hashPin(pin, auth.salt);
  if (candidate === auth.pinHash) {
    setSessionUnlocked(true);
    return true;
  }
  return false;
}

export async function importSyncKeyWithPin(
  rawKey: string,
  pin: string
): Promise<{ ok: boolean; error?: string; restoredProgress?: boolean }> {
  const trimmed = rawKey.trim();
  if (!trimmed.startsWith('GATE27-')) {
    return { ok: false, error: 'Invalid Sync Key. It must start with "GATE27-".' };
  }
  try {
    const json = decodeUtf8Base64(trimmed.slice('GATE27-'.length));
    const payload = JSON.parse(json) as SyncPayload;
    if (!payload || payload.v !== 1 || !payload.s || !payload.h) {
      return { ok: false, error: 'Corrupted or unsupported Sync Key.' };
    }
    const candidateHash = await hashPin(pin, payload.s);
    if (candidateHash !== payload.h) {
      return { ok: false, error: 'Incorrect PIN for this Sync Key. Enter the same PIN you created on your other device.' };
    }
    const auth: StoredPinAuth = {
      salt: payload.s,
      pinHash: payload.h,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(PIN_AUTH_KEY, JSON.stringify(auth));
    let restoredProgress = false;
    if (payload.gate) {
      saveGateState(payload.gate);
      restoredProgress = true;
    }
    if (payload.placement) {
      savePlacementState(payload.placement);
      restoredProgress = true;
    }
    if (payload.shared) {
      saveSharedState(payload.shared);
      restoredProgress = true;
    }
    setSessionUnlocked(true);
    return { ok: true, restoredProgress };
  } catch {
    return { ok: false, error: 'Could not read Sync Key. Please copy the full key again.' };
  }
}

export function clearLocalPinAuth(): void {
  localStorage.removeItem(PIN_AUTH_KEY);
  setSessionUnlocked(false);
}

export function hasAnyLocalProgress(): boolean {
  return Boolean(
    localStorage.getItem(GATE_EXT_KEY) ||
      localStorage.getItem(LEGACY_GATE_KEY) ||
      localStorage.getItem(PLACEMENT_KEY)
  );
}
