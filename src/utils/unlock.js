import { APP_CONFIG } from '../config.js';

export function encodeUnlockDigest(raw) {
  const clean = String(raw || '').trim().toUpperCase();
  let hex = '';
  for (let i = 0; i < clean.length; i++) {
    hex += ((clean.charCodeAt(i) ^ 0x5A) & 0xFF).toString(16).padStart(2, '0');
  }
  return hex;
}

export async function sha256Hex(raw) {
  const subtle = typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.subtle;
  if (!subtle) return null;
  const buf = new TextEncoder().encode(raw);
  const hashBuf = await subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyUnlockCode(rawInput) {
  const clean = String(rawInput || '').trim().toUpperCase();
  if (!clean) return false;
  if (APP_CONFIG.UNLOCK_DIGESTS.includes(encodeUnlockDigest(clean))) {
    return true;
  }
  try {
    if (APP_CONFIG.UNLOCK_HASHES.length > 0) {
      const hashHex = await sha256Hex(clean);
      if (hashHex && APP_CONFIG.UNLOCK_HASHES.includes(hashHex)) {
        return true;
      }
    }
  } catch (_err) {
    // Web Crypto unavailable
  }
  return false;
}

export async function checkMagicAutoUnlock(onSuccess) {
  try {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    const candidate = params.get('unlock') || params.get('code');
    if (!candidate) return false;
    const ok = await verifyUnlockCode(candidate);
    if (ok) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      if (typeof onSuccess === 'function') onSuccess('magic_link');
      return true;
    }
  } catch (_err) {
    // Ignore malformed query params
  }
  return false;
}
