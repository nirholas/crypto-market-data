import { describe, it, expect } from 'vitest';
import { cn, truncateAddress, formatNumber, formatBalance, formatDate } from './helpers';

describe('cn', () => {
  it('merges conflicting Tailwind classes with the last one winning', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('drops falsy values', () => {
    expect(cn('a', false && 'b', undefined, 'c')).toBe('a c');
  });
});

describe('truncateAddress', () => {
  const address = '0x1234567890abcdef1234567890abcdef12345678';

  it('keeps the first 6 and last 4 characters by default', () => {
    expect(truncateAddress(address)).toBe('0x1234...5678');
  });

  it('honors custom lengths', () => {
    expect(truncateAddress(address, 4, 2)).toBe('0x12...78');
  });

  it('returns short input unchanged and empty input as an empty string', () => {
    expect(truncateAddress('0x1234')).toBe('0x1234');
    expect(truncateAddress('')).toBe('');
  });
});

describe('formatNumber', () => {
  it('adds thousands separators', () => {
    expect(formatNumber(1234567.891)).toBe('1,234,567.89');
  });

  it('parses numeric strings and limits decimals', () => {
    expect(formatNumber('0.123456', 3)).toBe('0.123');
  });

  it('returns "0" for non-numeric input', () => {
    expect(formatNumber('abc')).toBe('0');
  });
});

describe('formatBalance', () => {
  it('fixes to 4 decimals by default', () => {
    expect(formatBalance(1.23456789)).toBe('1.2346');
    expect(formatBalance('2')).toBe('2.0000');
  });

  it('flags dust balances', () => {
    expect(formatBalance(0.00001)).toBe('< 0.0001');
  });

  it('returns "0" for zero and non-numeric input', () => {
    expect(formatBalance(0)).toBe('0');
    expect(formatBalance('not a number')).toBe('0');
  });
});

describe('formatDate', () => {
  it('formats a Date and an ISO string identically', () => {
    const iso = '2024-03-05T14:30:00';
    expect(formatDate(iso)).toBe(formatDate(new Date(iso)));
    expect(formatDate(iso)).toMatch(/Mar 5, 2024/);
  });
});
