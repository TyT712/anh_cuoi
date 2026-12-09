import type { CeremonyKey } from '../config/wedding';

export const DEFAULT_GUEST_NAME = 'Quý khách';
export const DEFAULT_MAX_GUEST_LENGTH = 80;

// Strip C0/C1 control characters, zero-width spaces, and bidirectional override characters
const UNSAFE_INVISIBLE_CHARS =
  /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;

/**
 * Normalizes a guest name from untrusted input into clean plain text.
 * Always render the returned string using `element.textContent` (never `innerHTML`).
 */
export function sanitizeGuestName(
  raw: string | null | undefined,
  fallback: string = DEFAULT_GUEST_NAME,
  maxLength: number = DEFAULT_MAX_GUEST_LENGTH,
): string {
  if (typeof raw !== 'string') {
    return fallback;
  }

  const collapsed = raw
    .replace(UNSAFE_INVISIBLE_CHARS, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (collapsed.length === 0) {
    return fallback;
  }

  const limit = Math.max(1, Math.floor(maxLength));
  const codePoints = Array.from(collapsed);
  if (codePoints.length <= limit) {
    return collapsed;
  }

  const truncated = codePoints.slice(0, limit).join('').trim();
  return truncated.length > 0 ? truncated : fallback;
}

/**
 * Extracts and sanitizes the `?to=` query parameter from a URL search string.
 */
export function getGuestNameFromSearch(
  search: string,
  fallback: string = DEFAULT_GUEST_NAME,
  maxLength: number = DEFAULT_MAX_GUEST_LENGTH,
): string {
  const params = new URLSearchParams(search);
  return sanitizeGuestName(params.get('to'), fallback, maxLength);
}

/**
 * Resolves the optional `?tab=vu-quy|thanh-hon` query parameter for Demo 1.
 * Defaults to `'vuQuy'` when absent or unrecognized.
 */
export function getInitialCeremonyFromSearch(search: string): CeremonyKey {
  const params = new URLSearchParams(search);
  const raw = params.get('tab')?.trim().toLowerCase();
  if (raw === 'thanh-hon' || raw === 'thanhhon') {
    return 'thanhHon';
  }
  return 'vuQuy';
}
