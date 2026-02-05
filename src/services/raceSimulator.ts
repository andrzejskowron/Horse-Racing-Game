import type { Horse } from '@/types/Horse';
import type { RaceResult } from '@/types/Race';
import {
  BASE_SPEED_MPS,
  CONDITION_BONUS_MULTIPLIER,
  RANDOM_VARIANCE_MULTIPLIER,
  STAMINA_BONUS_MULTIPLIER,
  MINIMUM_SPEED_MULTIPLIER,
  CONDITION_MIDPOINT,
  STAMINA_DISTANCE_THRESHOLD_METERS,
  MILLISECONDS_PER_SECOND,
  PERCENTAGE_MAX,
} from '@/constants/speedConfig';

export interface HorseRaceState {
  horseId: string;
  speed: number;        // meters per second (m/s)
  finished: boolean;
  finishTime: number | null;  // milliseconds from race start
}

/**
 * Calculate a horse's speed for the race in meters per second (m/s)
 * Speed is influenced by condition and random variance
 *
 * Realistic horse racing speeds:
 * - Average racehorse: ~15-17 m/s (54-61 km/h)
 * - Top condition: ~18-20 m/s (65-72 km/h)
 * - Poor condition: ~12-14 m/s (43-50 km/h)
 *
 * @param horse - The horse with condition (1-100)
 * @param distance - Race distance in meters (affects stamina factor)
 * @returns Speed in meters per second
 */
function calculateHorseSpeed(horse: Horse, distance: number): number {
  // Condition affects speed: scaled to 20% of base speed (±60 m/s)
  // condition 1 → -60 m/s (240 m/s total)
  // condition 50 → 0 m/s (300 m/s total)
  // condition 100 → +60 m/s (360 m/s total)
  const conditionBonus = ((horse.condition - CONDITION_MIDPOINT) / CONDITION_MIDPOINT) * (BASE_SPEED_MPS * CONDITION_BONUS_MULTIPLIER);

  // Add randomness: ±10% of base speed (±30 m/s) to make races unpredictable
  const randomVariance = (Math.random() - 0.5) * (BASE_SPEED_MPS * RANDOM_VARIANCE_MULTIPLIER);

  // Longer distances slightly favor horses with better condition (stamina)
  // For races > 1800m, good condition provides up to 6.7% bonus
  const distanceFactor = distance > STAMINA_DISTANCE_THRESHOLD_METERS
    ? ((horse.condition - CONDITION_MIDPOINT) / CONDITION_MIDPOINT) * (BASE_SPEED_MPS * STAMINA_BONUS_MULTIPLIER)
    : 0;

  const finalSpeed = BASE_SPEED_MPS + conditionBonus + randomVariance + distanceFactor;

  // Ensure speed is always positive (minimum 50% of base speed)
  return Math.max(BASE_SPEED_MPS * MINIMUM_SPEED_MULTIPLIER, finalSpeed);
}

/**
 * Generate race states for all horses with their speeds
 * This should be called once at the start of the race
 */
export function generateHorseRaceStates(horses: Horse[], distance: number): HorseRaceState[] {
  return horses.map(horse => {
    const speed = calculateHorseSpeed(horse, distance);
    return {
      horseId: horse.id,
      speed,
      finished: false,
      finishTime: null,
    };
  });
}

/**
 * Generate race results from horse race states with actual finish times
 * @param raceStates - Array of horse race states with finish times
 * @param horses - Array of horses for name lookup
 * @returns Sorted race results (fastest first)
 */
export function generateRaceResults(
  raceStates: HorseRaceState[],
  horses: Horse[]
): RaceResult[] {
  // Create a map for quick horse lookup
  const horseMap = new Map(horses.map(h => [h.id, h]));

  // Create results from race states
  const results: RaceResult[] = raceStates
    .filter(state => state.finishTime !== null)
    .map(state => {
      const horse = horseMap.get(state.horseId);
      return {
        horseId: state.horseId,
        horseName: horse?.name || 'Unknown',
        position: 0, // Will be set after sorting
        time: state.finishTime!,
      };
    });

  // Sort by finish time (fastest first)
  results.sort((a, b) => a.time - b.time);

  // Assign positions
  results.forEach((result, index) => {
    result.position = index + 1;
  });

  return results;
}

/**
 * Calculate horse position based on speed and elapsed time
 * Uses physics: distance = speed × time
 *
 * @param speed - The horse's speed in meters per second (m/s)
 * @param elapsedTime - Time elapsed since race start in milliseconds
 * @param raceDistance - Total race distance in meters
 * @returns Position as percentage (0-100) for UI rendering
 */
export function calculateHorsePosition(
  speed: number,
  elapsedTime: number,
  raceDistance: number
): number {
  // Convert elapsed time from milliseconds to seconds
  const elapsedSeconds = elapsedTime / MILLISECONDS_PER_SECOND;

  // Calculate distance traveled: distance = speed × time
  const distanceTraveled = speed * elapsedSeconds;

  // Convert to percentage of total race distance for UI
  const positionPercentage = (distanceTraveled / raceDistance) * PERCENTAGE_MAX;

  // Cap at 100% (finish line)
  return Math.min(positionPercentage, PERCENTAGE_MAX);
}

/**
 * Calculate the actual finish time for a horse based on their speed and race distance
 * Uses physics: time = distance / speed
 *
 * @param speed - The horse's speed in meters per second (m/s)
 * @param raceDistance - Total race distance in meters
 * @returns Time in milliseconds to complete the race
 */
export function calculateFinishTimeFromSpeed(speed: number, raceDistance: number): number {
  // Calculate time in seconds: time = distance / speed
  const timeInSeconds = raceDistance / speed;

  // Convert to milliseconds
  return timeInSeconds * MILLISECONDS_PER_SECOND;
}
