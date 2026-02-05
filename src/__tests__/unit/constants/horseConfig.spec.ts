import { describe, it, expect } from 'vitest';
import { HORSE_COLORS, HORSES_PER_RACE, TOTAL_HORSES } from '@/constants/horseConfig';

describe('horseConfig', () => {
  describe('HORSE_COLORS', () => {
    it('should have 20 unique colors', () => {
      expect(HORSE_COLORS).toHaveLength(20);
    });

    it('should contain unique color values', () => {
      const uniqueColors = new Set(HORSE_COLORS);
      expect(uniqueColors.size).toBe(20);
    });

    it('should have all colors as strings', () => {
      HORSE_COLORS.forEach(color => {
        expect(typeof color).toBe('string');
        expect(color.length).toBeGreaterThan(0);
      });
    });

    it('should have valid hex color format', () => {
      const hexColorRegex = /^#[0-9A-Fa-f]{6}$/;
      HORSE_COLORS.forEach(color => {
        expect(hexColorRegex.test(color)).toBe(true);
      });
    });
  });

  describe('HORSES_PER_RACE', () => {
    it('should be 10', () => {
      expect(HORSES_PER_RACE).toBe(10);
    });

    it('should be a positive number', () => {
      expect(HORSES_PER_RACE).toBeGreaterThan(0);
      expect(typeof HORSES_PER_RACE).toBe('number');
    });
  });

  describe('TOTAL_HORSES', () => {
    it('should be 20', () => {
      expect(TOTAL_HORSES).toBe(20);
    });

    it('should be a positive number', () => {
      expect(TOTAL_HORSES).toBeGreaterThan(0);
      expect(typeof TOTAL_HORSES).toBe('number');
    });

    it('should be greater than or equal to HORSES_PER_RACE', () => {
      expect(TOTAL_HORSES).toBeGreaterThanOrEqual(HORSES_PER_RACE);
    });
  });
});

