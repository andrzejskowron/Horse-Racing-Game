/**
 * Speed calculation configuration constants
 * These constants control the physics simulation of horse racing
 */

// ============================================================================
// Speed Calculation Constants
// ============================================================================

/**
 * Base speed for an average racehorse in meters per second (m/s).
 * Raised from realistic values (~15-17 m/s) to 300 m/s for faster testing.
 */
export const BASE_SPEED_MPS = 300.0;

/**
 * Multiplier for condition bonus calculation.
 * Represents 20% of base speed (±60 m/s range based on condition).
 */
export const CONDITION_BONUS_MULTIPLIER = 0.2;

/**
 * Multiplier for random variance in speed calculation.
 * Represents ±10% of base speed (total range of 20%, ±30 m/s).
 */
export const RANDOM_VARIANCE_MULTIPLIER = 0.2;

/**
 * Multiplier for stamina bonus on long-distance races.
 * Represents 6.7% of base speed for horses with good condition.
 */
export const STAMINA_BONUS_MULTIPLIER = 0.067;

/**
 * Minimum speed multiplier to ensure horses always move forward.
 * Represents 50% of base speed as the absolute minimum.
 */
export const MINIMUM_SPEED_MULTIPLIER = 0.5;

// ============================================================================
// Condition Constants
// ============================================================================

/**
 * Midpoint value for horse condition (neutral condition).
 * Condition values range from 1-100, with 50 being neutral.
 */
export const CONDITION_MIDPOINT = 50;

// ============================================================================
// Distance Constants
// ============================================================================

/**
 * Distance threshold in meters for stamina bonus activation.
 * Races longer than this distance favor horses with better condition.
 */
export const STAMINA_DISTANCE_THRESHOLD_METERS = 1800;

// ============================================================================
// Conversion Constants
// ============================================================================

/**
 * Conversion factor from seconds to milliseconds.
 */
export const MILLISECONDS_PER_SECOND = 1000;

/**
 * Maximum percentage value (100%).
 * Used for capping position percentages and conversions.
 */
export const PERCENTAGE_MAX = 100;

