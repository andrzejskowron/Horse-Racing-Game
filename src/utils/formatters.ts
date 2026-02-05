/**
 * Returns the ordinal suffix for a given number.
 * Examples: 1 -> "st", 2 -> "nd", 3 -> "rd", 4 -> "th", 11 -> "th", 21 -> "st"
 */
export function getOrdinalSuffix(num: number): string {
  const lastDigit = num % 10;
  const lastTwoDigits = num % 100;

  // Special cases for 11, 12, 13
  if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
    return 'th';
  }

  // Regular cases based on last digit
  switch (lastDigit) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

/**
 * Formats a number with its ordinal suffix.
 * Examples: 1 -> "1st", 2 -> "2nd", 3 -> "3rd", 4 -> "4th"
 */
export function formatOrdinal(num: number): string {
  return `${num}${getOrdinalSuffix(num)}`;
}

/**
 * Formats time in milliseconds to a readable string with seconds.
 * Examples: 5234 -> "5.23s", 10000 -> "10.00s", 1500 -> "1.50s"
 * @param milliseconds - Time in milliseconds
 * @returns Formatted time string with 2 decimal places
 */
export function formatTime(milliseconds: number): string {
  const seconds = milliseconds / 1000;
  return `${seconds.toFixed(2)}s`;
}
