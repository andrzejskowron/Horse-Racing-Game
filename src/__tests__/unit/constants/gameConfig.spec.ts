import { describe, it, expect } from 'vitest';
import { TOTAL_ROUNDS } from '@/constants/gameConfig';
import { RACE_DISTANCES } from '@/constants/raceConfig';

describe('gameConfig', () => {
  describe('TOTAL_ROUNDS', () => {
    it('should be 6', () => {
      expect(TOTAL_ROUNDS).toBe(6);
    });

    it('should be a positive number', () => {
      expect(TOTAL_ROUNDS).toBeGreaterThan(0);
      expect(typeof TOTAL_ROUNDS).toBe('number');
    });

    it('should match the number of race distances', () => {
      expect(TOTAL_ROUNDS).toBe(RACE_DISTANCES.length);
    });
  });
});

