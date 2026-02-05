import { describe, it, expect } from 'vitest';
import { getOrdinalSuffix, formatOrdinal, formatTime } from '@/utils/formatters';

describe('formatters', () => {
  describe('getOrdinalSuffix', () => {
    it('should return "st" for numbers ending in 1 (except 11)', () => {
      expect(getOrdinalSuffix(1)).toBe('st');
      expect(getOrdinalSuffix(21)).toBe('st');
      expect(getOrdinalSuffix(31)).toBe('st');
      expect(getOrdinalSuffix(101)).toBe('st');
    });

    it('should return "nd" for numbers ending in 2 (except 12)', () => {
      expect(getOrdinalSuffix(2)).toBe('nd');
      expect(getOrdinalSuffix(22)).toBe('nd');
      expect(getOrdinalSuffix(32)).toBe('nd');
      expect(getOrdinalSuffix(102)).toBe('nd');
    });

    it('should return "rd" for numbers ending in 3 (except 13)', () => {
      expect(getOrdinalSuffix(3)).toBe('rd');
      expect(getOrdinalSuffix(23)).toBe('rd');
      expect(getOrdinalSuffix(33)).toBe('rd');
      expect(getOrdinalSuffix(103)).toBe('rd');
    });

    it('should return "th" for numbers ending in 11, 12, 13', () => {
      expect(getOrdinalSuffix(11)).toBe('th');
      expect(getOrdinalSuffix(12)).toBe('th');
      expect(getOrdinalSuffix(13)).toBe('th');
      expect(getOrdinalSuffix(111)).toBe('th');
      expect(getOrdinalSuffix(112)).toBe('th');
      expect(getOrdinalSuffix(113)).toBe('th');
    });

    it('should return "th" for all other numbers', () => {
      expect(getOrdinalSuffix(4)).toBe('th');
      expect(getOrdinalSuffix(5)).toBe('th');
      expect(getOrdinalSuffix(10)).toBe('th');
      expect(getOrdinalSuffix(20)).toBe('th');
      expect(getOrdinalSuffix(100)).toBe('th');
    });
  });

  describe('formatOrdinal', () => {
    it('should format numbers with correct ordinal suffix', () => {
      expect(formatOrdinal(1)).toBe('1st');
      expect(formatOrdinal(2)).toBe('2nd');
      expect(formatOrdinal(3)).toBe('3rd');
      expect(formatOrdinal(4)).toBe('4th');
      expect(formatOrdinal(11)).toBe('11th');
      expect(formatOrdinal(21)).toBe('21st');
      expect(formatOrdinal(22)).toBe('22nd');
      expect(formatOrdinal(23)).toBe('23rd');
    });
  });

  describe('formatTime', () => {
    it('should format milliseconds to seconds with 2 decimal places', () => {
      expect(formatTime(5234)).toBe('5.23s');
      expect(formatTime(10000)).toBe('10.00s');
      expect(formatTime(1500)).toBe('1.50s');
    });

    it('should handle zero milliseconds', () => {
      expect(formatTime(0)).toBe('0.00s');
    });

    it('should handle very small values', () => {
      expect(formatTime(1)).toBe('0.00s');
      expect(formatTime(10)).toBe('0.01s');
      expect(formatTime(100)).toBe('0.10s');
    });

    it('should handle large values', () => {
      expect(formatTime(60000)).toBe('60.00s');
      expect(formatTime(123456)).toBe('123.46s');
    });

    it('should always show exactly 2 decimal places', () => {
      const result1 = formatTime(5000);
      expect(result1).toBe('5.00s');
      expect(result1.split('.')[1]).toHaveLength(3); // "00s" = 3 chars

      const result2 = formatTime(5234);
      expect(result2).toBe('5.23s');
      expect(result2.split('.')[1]).toHaveLength(3); // "23s" = 3 chars
    });

    it('should round to 2 decimal places correctly', () => {
      expect(formatTime(5235)).toBe('5.24s'); // 5.235 rounds up to 5.24
      expect(formatTime(5234)).toBe('5.23s'); // 5.234 rounds down to 5.23
      expect(formatTime(5999)).toBe('6.00s'); // 5.999 rounds up to 6.00
    });

    it('should handle typical race finish times', () => {
      // Typical race times are 5-10 seconds (5000-10000ms)
      expect(formatTime(5000)).toBe('5.00s');
      expect(formatTime(6500)).toBe('6.50s');
      expect(formatTime(7234)).toBe('7.23s');
      expect(formatTime(8999)).toBe('9.00s');
      expect(formatTime(10000)).toBe('10.00s');
    });

    it('should format fractional seconds correctly', () => {
      expect(formatTime(500)).toBe('0.50s');
      expect(formatTime(250)).toBe('0.25s');
      expect(formatTime(750)).toBe('0.75s');
    });
  });
});

