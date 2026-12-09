import { describe, expect, it } from 'vitest';
import {
  DEFAULT_GUEST_NAME,
  DEFAULT_MAX_GUEST_LENGTH,
  getGuestNameFromSearch,
  getInitialCeremonyFromSearch,
  sanitizeGuestName,
} from '../src/modules/guest';

describe('sanitizeGuestName', () => {
  it('returns default fallback when input is null, undefined, or empty', () => {
    expect(sanitizeGuestName(null)).toBe(DEFAULT_GUEST_NAME);
    expect(sanitizeGuestName(undefined)).toBe(DEFAULT_GUEST_NAME);
    expect(sanitizeGuestName('')).toBe(DEFAULT_GUEST_NAME);
  });

  it('returns default fallback when input contains only whitespace or invisible chars', () => {
    expect(sanitizeGuestName('   \t\n  ')).toBe(DEFAULT_GUEST_NAME);
    expect(sanitizeGuestName('\u200B\uFEFF\u0000')).toBe(DEFAULT_GUEST_NAME);
  });

  it('trims leading/trailing spaces and collapses repeated whitespace', () => {
    expect(sanitizeGuestName('   Anh    Minh   ')).toBe('Anh Minh');
    expect(sanitizeGuestName('Gia\tđình\nAnh   Nam')).toBe('Gia đình Anh Nam');
  });

  it('preserves full Vietnamese diacritics and ampersands', () => {
    const longVietnamese = 'Gia đình Anh Nguyễn Văn Minh & Chị Trần Thị Hương';
    expect(sanitizeGuestName(longVietnamese)).toBe(longVietnamese);
  });

  it('strips control characters and bidirectional override characters', () => {
    expect(sanitizeGuestName('Anh\u0000Minh\u202E\u200B & Chị Lan\u001F')).toBe(
      'Anh Minh & Chị Lan',
    );
  });

  it('truncates strings exceeding maxLength without splitting surrogate pairs', () => {
    const overlong = 'A'.repeat(DEFAULT_MAX_GUEST_LENGTH + 25);
    const result = sanitizeGuestName(overlong);
    expect(Array.from(result).length).toBe(DEFAULT_MAX_GUEST_LENGTH);

    const withEmojiBoundary = `${'A'.repeat(79)}💐✨`;
    const emojiResult = sanitizeGuestName(
      withEmojiBoundary,
      DEFAULT_GUEST_NAME,
      80,
    );
    expect(Array.from(emojiResult).length).toBe(80);
    expect(emojiResult.endsWith('💐')).toBe(true);
  });

  it('keeps XSS payloads as inert plain text (never executed when rendered via textContent)', () => {
    expect(sanitizeGuestName('<script>alert(1)</script>')).toBe(
      '<script>alert(1)</script>',
    );
    expect(sanitizeGuestName('<img src=x onerror=alert(1)>')).toBe(
      '<img src=x onerror=alert(1)>',
    );
  });
});

describe('getGuestNameFromSearch', () => {
  it('returns fallback when ?to= is absent or empty', () => {
    expect(getGuestNameFromSearch('')).toBe('Quý khách');
    expect(getGuestNameFromSearch('?foo=bar')).toBe('Quý khách');
    expect(getGuestNameFromSearch('?to=')).toBe('Quý khách');
    expect(getGuestNameFromSearch('?to=%20%20%20')).toBe('Quý khách');
  });

  it('parses short and encoded Vietnamese names with ampersands', () => {
    expect(getGuestNameFromSearch('?to=Anh+Minh')).toBe('Anh Minh');
    expect(
      getGuestNameFromSearch(
        '?to=Gia+%C4%91%C3%ACnh+Anh+Nguy%E1%BB%85n+V%C4%83n+Minh+%26+Ch%E1%BB%8B+Tr%E1%BA%A7n+Th%E1%BB%8B+H%C6%B0%C6%A1ng',
      ),
    ).toBe('Gia đình Anh Nguyễn Văn Minh & Chị Trần Thị Hương');
  });

  it('handles encoded XSS query payloads safely as plain text', () => {
    expect(
      getGuestNameFromSearch('?to=%3Cscript%3Ealert(1)%3C%2Fscript%3E'),
    ).toBe('<script>alert(1)</script>');
  });
});

describe('getInitialCeremonyFromSearch', () => {
  it('defaults to vuQuy when tab param is absent or unrecognized', () => {
    expect(getInitialCeremonyFromSearch('')).toBe('vuQuy');
    expect(getInitialCeremonyFromSearch('?to=Anh+Minh')).toBe('vuQuy');
    expect(getInitialCeremonyFromSearch('?tab=other')).toBe('vuQuy');
  });

  it('selects thanhHon or vuQuy from case-insensitive tab param', () => {
    expect(getInitialCeremonyFromSearch('?tab=vu-quy')).toBe('vuQuy');
    expect(getInitialCeremonyFromSearch('?tab=thanh-hon')).toBe('thanhHon');
    expect(getInitialCeremonyFromSearch('?to=Anh+Minh&tab=THANH-HON')).toBe(
      'thanhHon',
    );
  });
});
