import { test, expect } from '@playwright/test';

test.describe('Race Results with Finishing Times', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the app to be fully loaded by checking for a key element
    await page.waitForSelector('button:has-text("GENERATE PROGRAM")', { timeout: 10000 });
  });

  test('should display finishing times in race results after race completes', async ({ page }) => {
    // Generate program
    const generateBtn = page.locator('button:has-text("GENERATE PROGRAM")');
    await generateBtn.click();

    // Wait for program to be generated
    await page.waitForTimeout(500);

    // Start the race
    const startBtn = page.locator('button:has-text("START RACE")');
    await startBtn.click();

    // Wait for race to complete (races typically take 5-10 seconds)
    // We'll wait for the "NEXT ROUND" button to appear, which indicates race completion
    await page.waitForSelector('button:has-text("NEXT ROUND")', { timeout: 15000 });

    // Verify that race results are displayed
    const resultsPanel = page.locator('[data-testid="race-results"]').first();
    await expect(resultsPanel).toBeVisible();

    // Verify that the Time column header exists in results
    const timeHeader = resultsPanel.locator('th:has-text("Time")');
    await expect(timeHeader).toBeVisible();

    // Verify that time values are displayed for each result row
    const timeValues = resultsPanel.locator('.round-time');
    const timeCount = await timeValues.count();
    expect(timeCount).toBe(10); // Should have 10 horses in each race

    // Verify that time values are properly formatted (e.g., "5.23s")
    const firstTimeValue = await timeValues.first().textContent();
    expect(firstTimeValue).toMatch(/^\d+\.\d{2}s$/); // Format: "X.XXs"

    // Verify all time values are formatted correctly
    for (let i = 0; i < timeCount; i++) {
      const timeText = await timeValues.nth(i).textContent();
      expect(timeText).toMatch(/^\d+\.\d{2}s$/);
    }
  });

  test('should not display Time column in Program panel', async ({ page }) => {
    // Generate program
    const generateBtn = page.locator('button:has-text("GENERATE PROGRAM")');
    await generateBtn.click();

    // Wait for program to be generated
    await page.waitForTimeout(500);

    // Find the Program panel (it should have the blue background)
    // We'll look for the panel with title "Program"
    const programPanel = page.locator('.race-panel').filter({ hasText: 'Program' }).first();
    await expect(programPanel).toBeVisible();

    // Verify that the Time column header does NOT exist in program
    const timeHeader = programPanel.locator('th:has-text("Time")');
    await expect(timeHeader).not.toBeVisible();

    // Verify that time cells do NOT exist in program
    const timeCells = programPanel.locator('.round-time');
    const timeCount = await timeCells.count();
    expect(timeCount).toBe(0);
  });

  test('should display times in ascending order (fastest first)', async ({ page }) => {
    // Generate program
    const generateBtn = page.locator('button:has-text("GENERATE PROGRAM")');
    await generateBtn.click();

    // Wait for program to be generated
    await page.waitForTimeout(500);

    // Start the race
    const startBtn = page.locator('button:has-text("START RACE")');
    await startBtn.click();

    // Wait for race to complete
    await page.waitForSelector('button:has-text("NEXT ROUND")', { timeout: 15000 });

    // Get all time values from the results
    const resultsPanel = page.locator('[data-testid="race-results"]').first();
    const timeValues = resultsPanel.locator('.round-time');
    const timeCount = await timeValues.count();

    // Extract time values and convert to numbers
    const times: number[] = [];
    for (let i = 0; i < timeCount; i++) {
      const timeText = await timeValues.nth(i).textContent();
      // Extract number from "X.XXs" format
      const timeNumber = parseFloat(timeText?.replace('s', '') || '0');
      times.push(timeNumber);
    }

    // Verify times are in ascending order (fastest to slowest)
    for (let i = 1; i < times.length; i++) {
      expect(times[i]).toBeGreaterThanOrEqual(times[i - 1]);
    }
  });

  test('should display consistent row heights between Program and Results', async ({ page }) => {
    // Start the race first - this populates the participants in the Program panel
    const startBtn = page.locator('button:has-text("START RACE")');
    await startBtn.click();

    // Wait for the Program panel to have round-row elements (populated after race starts)
    const programPanel = page.locator('.race-panel').filter({ hasText: 'Program' }).first();
    const programRow = programPanel.locator('.round-row').first();
    await programRow.waitFor({ state: 'visible', timeout: 10000 });
    const programRowHeight = await programRow.boundingBox();

    // Wait for race to complete
    await page.waitForSelector('button:has-text("NEXT ROUND")', { timeout: 15000 });

    // Get a row from the Results panel
    const resultsPanel = page.locator('[data-testid="race-results"]').first();
    const resultsRow = resultsPanel.locator('.round-row').first();
    const resultsRowHeight = await resultsRow.boundingBox();

    // Verify both rows have the same height
    expect(programRowHeight?.height).toBe(resultsRowHeight?.height);
  });
});
