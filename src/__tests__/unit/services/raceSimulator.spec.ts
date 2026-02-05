import { describe, it, expect } from 'vitest';
import {
  generateHorseRaceStates,
  generateRaceResults,
  calculateHorsePosition
} from '@/services/raceSimulator';
import { generateHorses } from '@/utils/horseGenerator';
import { HORSES_PER_RACE } from '@/constants/horseConfig';

describe('raceSimulator', () => {
  describe('generateHorseRaceStates', () => {
    it('should generate race states for all horses', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      expect(raceStates).toHaveLength(HORSES_PER_RACE);
    });

    it('should initialize all horses as not finished', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      raceStates.forEach(state => {
        expect(state.finished).toBe(false);
        expect(state.finishTime).toBeNull();
      });
    });

    it('should assign speeds to all horses', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      raceStates.forEach(state => {
        expect(state.speed).toBeGreaterThan(0);
        expect(typeof state.speed).toBe('number');
      });
    });

    it('should generally give higher speeds to horses with better condition', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      horses[0].condition = 100; // Best condition
      horses[1].condition = 1;   // Worst condition

      // Run multiple times to check tendency
      let bestHorseFasterCount = 0;

      for (let i = 0; i < 100; i++) {
        const raceStates = generateHorseRaceStates(horses, 1600);
        const bestHorseState = raceStates.find(s => s.horseId === horses[0].id);
        const worstHorseState = raceStates.find(s => s.horseId === horses[1].id);

        if (bestHorseState && worstHorseState && bestHorseState.speed > worstHorseState.speed) {
          bestHorseFasterCount++;
        }
      }

      // Best horse should be faster more often than not
      expect(bestHorseFasterCount).toBeGreaterThan(50);
    });
  });

  describe('generateRaceResults', () => {
    it('should return results for all finished horses', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      // Simulate all horses finishing
      raceStates.forEach((state, index) => {
        state.finished = true;
        state.finishTime = 5000 + index * 100; // Stagger finish times
      });

      const results = generateRaceResults(raceStates, horses);

      expect(results).toHaveLength(HORSES_PER_RACE);
    });

    it('should rank horses from 1 to total count', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      raceStates.forEach((state, index) => {
        state.finished = true;
        state.finishTime = 5000 + index * 100;
      });

      const results = generateRaceResults(raceStates, horses);
      const positions = results.map(r => r.position);
      positions.sort((a, b) => a - b);

      expect(positions).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it('should assign unique positions to each horse', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      raceStates.forEach((state, index) => {
        state.finished = true;
        state.finishTime = 5000 + index * 100;
      });

      const results = generateRaceResults(raceStates, horses);
      const positions = results.map(r => r.position);
      const uniquePositions = new Set(positions);

      expect(uniquePositions.size).toBe(HORSES_PER_RACE);
    });

    it('should include horse ID and name in results', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      raceStates.forEach((state, index) => {
        state.finished = true;
        state.finishTime = 5000 + index * 100;
      });

      const results = generateRaceResults(raceStates, horses);

      results.forEach(result => {
        expect(result.horseId).toBeTruthy();
        expect(result.horseName).toBeTruthy();
        expect(typeof result.horseId).toBe('string');
        expect(typeof result.horseName).toBe('string');
      });
    });

    it('should include time in results', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      raceStates.forEach((state, index) => {
        state.finished = true;
        state.finishTime = 5000 + index * 100;
      });

      const results = generateRaceResults(raceStates, horses);

      results.forEach(result => {
        expect(result.time).toBeGreaterThan(0);
        expect(typeof result.time).toBe('number');
      });
    });

    it('should sort results by finish time (fastest first)', () => {
      const horses = generateHorses(HORSES_PER_RACE);
      const raceStates = generateHorseRaceStates(horses, 1600);

      // Assign finish times in reverse order
      raceStates.forEach((state, index) => {
        state.finished = true;
        state.finishTime = 10000 - index * 100; // Descending times
      });

      const results = generateRaceResults(raceStates, horses);

      // Results should be sorted by time (ascending)
      for (let i = 1; i < results.length; i++) {
        expect(results[i].time).toBeGreaterThanOrEqual(results[i - 1].time);
      }
    });
  });

  describe('calculateHorsePosition', () => {
    const raceDistance = 1600; // meters

    it('should return 0 at the start of the race', () => {
      const speed = 15; // m/s
      const position = calculateHorsePosition(speed, 0, raceDistance);

      expect(position).toBe(0);
    });

    it('should return a value between 0 and 100', () => {
      const speed = 15; // m/s

      // Test at various points in the race
      for (let elapsed = 0; elapsed <= 200000; elapsed += 10000) {
        const position = calculateHorsePosition(speed, elapsed, raceDistance);
        expect(position).toBeGreaterThanOrEqual(0);
        expect(position).toBeLessThanOrEqual(100);
      }
    });

    it('should increase position over time', () => {
      const speed = 15; // m/s

      const position1 = calculateHorsePosition(speed, 20000, raceDistance);
      const position2 = calculateHorsePosition(speed, 50000, raceDistance);
      const position3 = calculateHorsePosition(speed, 80000, raceDistance);

      expect(position2).toBeGreaterThan(position1);
      expect(position3).toBeGreaterThan(position2);
    });

    it('should cap position at 100', () => {
      const speed = 15; // m/s
      const position = calculateHorsePosition(speed, 500000, raceDistance); // Way past finish

      expect(position).toBe(100);
    });

    it('should handle different speeds correctly', () => {
      const elapsed = 50000; // 50 seconds

      const slowPosition = calculateHorsePosition(12, elapsed, raceDistance); // 12 m/s
      const fastPosition = calculateHorsePosition(18, elapsed, raceDistance); // 18 m/s

      // Faster horse should be further along
      expect(fastPosition).toBeGreaterThan(slowPosition);
    });

    it('should calculate position based on physics formula', () => {
      const speed = 16; // m/s
      const elapsed = 100000; // 100 seconds
      const distance = 1600; // meters

      const position = calculateHorsePosition(speed, elapsed, distance);

      // Physics: distance = speed × time
      // 16 m/s × 100s = 1600m = 100% of 1600m race
      expect(position).toBe(100);
    });

    it('should calculate correct position at halfway point', () => {
      const speed = 16; // m/s
      const elapsed = 50000; // 50 seconds
      const distance = 1600; // meters

      const position = calculateHorsePosition(speed, elapsed, distance);

      // Physics: 16 m/s × 50s = 800m = 50% of 1600m race
      expect(position).toBe(50);
    });

    it('should handle different race distances correctly', () => {
      const speed = 15; // m/s
      const elapsed = 80000; // 80 seconds

      // 15 m/s × 80s = 1200m
      const position1200 = calculateHorsePosition(speed, elapsed, 1200);
      const position2400 = calculateHorsePosition(speed, elapsed, 2400);

      // Should be 100% of 1200m race
      expect(position1200).toBe(100);
      // Should be 50% of 2400m race
      expect(position2400).toBe(50);
    });
  });
});
