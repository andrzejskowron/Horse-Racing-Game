import { describe, it, expect } from 'vitest';
import { RACE_DISTANCES } from '@/constants/raceConfig';

describe('raceConfig', () => {
  describe('RACE_DISTANCES', () => {
    it('should have 6 race distances', () => {
      expect(RACE_DISTANCES).toHaveLength(6);
    });

    it('should contain the correct distances', () => {
      expect(RACE_DISTANCES).toEqual([1200, 1400, 1600, 1800, 2000, 2200]);
    });

    it('should have distances in ascending order', () => {
      for (let i = 1; i < RACE_DISTANCES.length; i++) {
        expect(RACE_DISTANCES[i]).toBeGreaterThan(RACE_DISTANCES[i - 1]);
      }
    });

    it('should have all distances as positive numbers', () => {
      RACE_DISTANCES.forEach(distance => {
        expect(distance).toBeGreaterThan(0);
        expect(typeof distance).toBe('number');
      });
    });
  });
});
