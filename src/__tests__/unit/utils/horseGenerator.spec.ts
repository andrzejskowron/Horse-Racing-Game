import { describe, it, expect } from 'vitest';
import { generateHorses, selectRandomHorses } from '@/utils/horseGenerator';
import { TOTAL_HORSES, HORSES_PER_RACE } from '@/constants/horseConfig';

describe('horseGenerator', () => {
  describe('generateHorses', () => {
    it('should generate the correct number of horses', () => {
      const horses = generateHorses(TOTAL_HORSES);
      expect(horses).toHaveLength(TOTAL_HORSES);
    });

    it('should generate horses with unique IDs', () => {
      const horses = generateHorses(TOTAL_HORSES);
      const ids = horses.map(h => h.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(TOTAL_HORSES);
    });

    it('should generate horses with condition between 1 and 100', () => {
      const horses = generateHorses(TOTAL_HORSES);
      horses.forEach(horse => {
        expect(horse.condition).toBeGreaterThanOrEqual(1);
        expect(horse.condition).toBeLessThanOrEqual(100);
      });
    });

    it('should generate horses with unique colors', () => {
      const horses = generateHorses(TOTAL_HORSES);
      const colors = horses.map(h => h.color);
      const uniqueColors = new Set(colors);
      expect(uniqueColors.size).toBe(TOTAL_HORSES);
    });

    it('should initialize horses with currentPosition at 0', () => {
      const horses = generateHorses(TOTAL_HORSES);
      horses.forEach(horse => {
        expect(horse.currentPosition).toBe(0);
      });
    });

    it('should initialize horses with empty raceHistory', () => {
      const horses = generateHorses(TOTAL_HORSES);
      horses.forEach(horse => {
        expect(horse.raceHistory).toEqual([]);
      });
    });

    it('should generate horses with names', () => {
      const horses = generateHorses(TOTAL_HORSES);
      horses.forEach(horse => {
        expect(horse.name).toBeTruthy();
        expect(typeof horse.name).toBe('string');
      });
    });

    it('should generate horses with unique names', () => {
      const horses = generateHorses(TOTAL_HORSES);
      const names = horses.map(h => h.name);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(TOTAL_HORSES);
    });
  });

  describe('selectRandomHorses', () => {
    it('should select the correct number of horses', () => {
      const allHorses = generateHorses(TOTAL_HORSES);
      const selected = selectRandomHorses(allHorses, HORSES_PER_RACE);
      expect(selected).toHaveLength(HORSES_PER_RACE);
    });

    it('should reset currentPosition to 0 for selected horses', () => {
      const allHorses = generateHorses(TOTAL_HORSES);
      // Set some positions
      allHorses.forEach(h => h.currentPosition = 50);

      const selected = selectRandomHorses(allHorses, HORSES_PER_RACE);
      selected.forEach(horse => {
        expect(horse.currentPosition).toBe(0);
      });
    });

    it('should throw error when trying to select more horses than available', () => {
      const allHorses = generateHorses(5);
      expect(() => selectRandomHorses(allHorses, 10)).toThrow(
        'Invalid count: 10. Cannot select more horses (10) than available (5).'
      );
    });

    it('should select unique horses', () => {
      const allHorses = generateHorses(TOTAL_HORSES);
      const selected = selectRandomHorses(allHorses, HORSES_PER_RACE);
      const ids = selected.map(h => h.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(selected.length);
    });

    it('should return horses from the original array', () => {
      const allHorses = generateHorses(TOTAL_HORSES);
      const selected = selectRandomHorses(allHorses, HORSES_PER_RACE);

      selected.forEach(selectedHorse => {
        const found = allHorses.some(h => h.id === selectedHorse.id);
        expect(found).toBe(true);
      });
    });
  });
});
