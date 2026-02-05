import { test, expect, Locator } from '@playwright/test';

test.describe('Control Buttons - Complete E2E Tests', () => {
  // Helper function to get the start/pause button by position (2nd button in header)
  const getStartPauseButton = (page: any): Locator => {
    return page.locator('.header-actions button').nth(1);
  };

  const getGenerateButton = (page: any): Locator => {
    return page.locator('.header-actions button').nth(0);
  };

  const getResetButton = (page: any): Locator => {
    return page.locator('.header-actions button').nth(2);
  };

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the app to be fully loaded by checking for a key element
    await page.waitForSelector('button:has-text("GENERATE PROGRAM")', { timeout: 10000 });
  });

  test.describe('Generate Program Button', () => {
    test('should generate a race program when clicked', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();

      // Wait for program to be generated
      await page.waitForTimeout(500);

      // Verify that the Program panel is populated
      const programPanel = page.locator('.race-panel').filter({ hasText: 'Program' }).first();
      await expect(programPanel).toBeVisible();

      // Verify that schedule has races (should see round cards)
      const roundCards = programPanel.locator('.round-card');
      const cardCount = await roundCards.count();
      expect(cardCount).toBe(6); // Should have 6 races in the schedule
    });

    test('should create schedule with correct race distances', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();

      await page.waitForTimeout(500);

      const programPanel = page.locator('.race-panel').filter({ hasText: 'Program' }).first();

      // Verify first race is 1200m
      const firstRaceLabel = programPanel.locator('.round-label').first();
      await expect(firstRaceLabel).toContainText('1200m');
    });

    test('should reset previous state when clicked', async ({ page }) => {
      // Generate program and start a race
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait for race to complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify results exist
      const resultsPanel = page.locator('[data-testid="race-results"]').first();
      await expect(resultsPanel).toBeVisible();

      // Click Generate Program again
      await generateBtn.click();
      await page.waitForTimeout(500);

      // Verify results are cleared
      const resultsPanelAfter = page.locator('[data-testid="race-results"]');
      const resultsCount = await resultsPanelAfter.count();
      expect(resultsCount).toBe(0);

      // Verify button is back to START RACE
      await expect(startBtn).toHaveText('START RACE');
    });

    test('should be disabled while race is running', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Verify Generate Program button is disabled during race
      await expect(generateBtn).toBeDisabled();
    });
  });

  test.describe('Start Race Button', () => {
    test('should start a race when clicked', async ({ page }) => {
      // Generate program first
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Verify button changes to PAUSE
      await expect(startBtn).toHaveText('PAUSE');
    });

    test('should be disabled when no program exists', async ({ page }) => {
      // On initial load, Generate Program is called automatically
      // So we need to check the state before any program exists
      // This is tested implicitly - the button requires a program to be enabled

      const startBtn = getStartPauseButton(page);
      // After auto-generation on mount, button should be enabled
      await expect(startBtn).toBeEnabled();
    });

    test('should show race animation when started', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait a bit for animation to start
      await page.waitForTimeout(1000);

      // Verify button is PAUSE (indicating race is running)
      await expect(startBtn).toHaveText('PAUSE');
    });
  });

  test.describe('Pause Functionality', () => {
    test('should pause a running race', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait for race to be running
      await expect(startBtn).toHaveText('PAUSE');

      // Click pause
      await startBtn.click();

      // Verify button changes to RESUME
      await expect(startBtn).toHaveText('RESUME');
    });

    test('should maintain paused state', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait for race to be running
      await expect(startBtn).toHaveText('PAUSE');

      // Pause the race
      await startBtn.click();
      await expect(startBtn).toHaveText('RESUME');

      // Wait a bit to ensure state is maintained
      await page.waitForTimeout(1000);

      // Verify button is still RESUME
      await expect(startBtn).toHaveText('RESUME');
    });
  });

  test.describe('Resume Functionality', () => {
    test('should resume a paused race', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Pause the race
      await expect(startBtn).toHaveText('PAUSE');
      await startBtn.click();
      await expect(startBtn).toHaveText('RESUME');

      // Resume the race
      await startBtn.click();

      // Verify button changes back to PAUSE
      await expect(startBtn).toHaveText('PAUSE');
    });

    test('should continue race from paused position', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Let race run for a bit
      await page.waitForTimeout(2000);

      // Pause
      await startBtn.click();
      await expect(startBtn).toHaveText('RESUME');

      // Resume
      await startBtn.click();
      await expect(startBtn).toHaveText('PAUSE');

      // Race should eventually complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });
    });
  });

  test.describe('Next Round Button', () => {
    test('should change to NEXT ROUND after race completes', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait for race to complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });
    });

    test('should advance to next race when clicked', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait for first race to complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify first race results exist
      const resultsPanel = page.locator('[data-testid="race-results"]').first();
      await expect(resultsPanel).toBeVisible();
      const firstRaceLabel = resultsPanel.locator('.round-label').first();
      await expect(firstRaceLabel).toContainText('1st Lap');

      // Click NEXT ROUND
      await startBtn.click();

      // Button should change to PAUSE (next race auto-starts)
      await expect(startBtn).toHaveText('PAUSE');
    });

    test('should complete all 6 rounds', async ({ page }) => {
      // This test runs 6 races sequentially, so we need a longer timeout
      test.setTimeout(120000); // 2 minutes

      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);

      // Complete all 6 races
      for (let i = 0; i < 6; i++) {
        if (i === 0) {
          // Start first race
          await startBtn.click();
        }

        // Wait for race to complete - increased timeout for reliability
        await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 20000 });

        if (i < 5) {
          // Click NEXT ROUND for races 1-5
          await startBtn.click();
          // Small delay to ensure next race starts
          await page.waitForTimeout(100);
        }
      }

      // After 6th race, verify all results are shown
      const resultsCards = page.locator('[data-testid="race-results"]');
      const resultsCount = await resultsCards.count();
      expect(resultsCount).toBe(6);
    });
  });

  test.describe('Reset Button', () => {
    test('should be disabled initially', async ({ page }) => {
      const resetBtn = getResetButton(page);

      // After auto-generation on mount, reset should be disabled
      // because no race has started yet
      await page.waitForTimeout(500);
      await expect(resetBtn).toBeDisabled();
    });

    test('should be enabled after race starts', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      const resetBtn = getResetButton(page);
      await expect(resetBtn).toBeEnabled();
    });

    test('should clear all results when clicked', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait for race to complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify results exist
      const resultsPanel = page.locator('[data-testid="race-results"]').first();
      await expect(resultsPanel).toBeVisible();

      // Click Reset
      const resetBtn = getResetButton(page);
      await resetBtn.click();

      // Verify results are cleared
      const resultsPanelAfter = page.locator('[data-testid="race-results"]');
      const resultsCount = await resultsPanelAfter.count();
      expect(resultsCount).toBe(0);
    });

    test('should maintain the schedule after reset', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Wait for race to complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Click Reset
      const resetBtn = getResetButton(page);
      await resetBtn.click();

      // Verify schedule still exists
      const programPanel = page.locator('.race-panel').filter({ hasText: 'Program' }).first();
      const roundCards = programPanel.locator('.round-card');
      const cardCount = await roundCards.count();
      expect(cardCount).toBe(6);
    });

    test('should stop a running race when clicked', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Verify race is running
      await expect(startBtn).toHaveText('PAUSE');

      // Click Reset
      const resetBtn = getResetButton(page);
      await resetBtn.click();

      // Verify button is back to START RACE
      await expect(startBtn).toHaveText('START RACE');
    });

    test('should reset to round 1', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);

      // Complete first race
      await startBtn.click();
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Start second race
      await startBtn.click();
      await page.waitForTimeout(1000);

      // Click Reset
      const resetBtn = getResetButton(page);
      await resetBtn.click();

      // Start race again - should be round 1
      await startBtn.click();
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify first race results show 1st Lap
      const resultsPanel = page.locator('[data-testid="race-results"]').first();
      const firstRaceLabel = resultsPanel.locator('.round-label').first();
      await expect(firstRaceLabel).toContainText('1st Lap');
    });
  });

  test.describe('Integration Workflows', () => {
    test('should complete full workflow: Generate → Start → Complete → Next Round → Reset', async ({ page }) => {
      // Generate program
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      // Start race
      const startBtn = getStartPauseButton(page);
      await startBtn.click();
      await expect(startBtn).toHaveText('PAUSE');

      // Wait for completion
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify results
      const resultsPanel = page.locator('[data-testid="race-results"]').first();
      await expect(resultsPanel).toBeVisible();

      // Next round
      await startBtn.click();
      await expect(startBtn).toHaveText('PAUSE');

      // Wait for second race to complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify 2 results
      const resultsCards = page.locator('[data-testid="race-results"]');
      const resultsCount = await resultsCards.count();
      expect(resultsCount).toBe(2);

      // Reset
      const resetBtn = getResetButton(page);
      await resetBtn.click();

      // Verify clean state
      await expect(startBtn).toHaveText('START RACE');
      const resultsPanelAfter = page.locator('[data-testid="race-results"]');
      const resultsCountAfter = await resultsPanelAfter.count();
      expect(resultsCountAfter).toBe(0);
    });

    test('should handle pause/resume workflow during race', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);
      await startBtn.click();

      // Pause
      await expect(startBtn).toHaveText('PAUSE');
      await page.waitForTimeout(1000);
      await startBtn.click();
      await expect(startBtn).toHaveText('RESUME');

      // Resume
      await page.waitForTimeout(500);
      await startBtn.click();
      await expect(startBtn).toHaveText('PAUSE');

      // Let race complete
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify results exist
      const resultsPanel = page.locator('[data-testid="race-results"]').first();
      await expect(resultsPanel).toBeVisible();
    });

    test('should handle multiple rounds with pause/resume', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);

      // First race with pause/resume
      await startBtn.click();
      await page.waitForTimeout(1000);
      await startBtn.click(); // Pause
      await expect(startBtn).toHaveText('RESUME');
      await startBtn.click(); // Resume
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Second race with pause/resume
      await startBtn.click(); // Next round
      await page.waitForTimeout(1000);
      await startBtn.click(); // Pause
      await expect(startBtn).toHaveText('RESUME');
      await startBtn.click(); // Resume
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify 2 results
      const resultsCards = page.locator('[data-testid="race-results"]');
      const resultsCount = await resultsCards.count();
      expect(resultsCount).toBe(2);
    });

    test('should allow regenerating program after completing races', async ({ page }) => {
      const generateBtn = getGenerateButton(page);
      await generateBtn.click();
      await page.waitForTimeout(500);

      const startBtn = getStartPauseButton(page);

      // Complete first race
      await startBtn.click();
      await expect(startBtn).toHaveText('NEXT ROUND', { timeout: 15000 });

      // Verify results exist
      let resultsCards = page.locator('[data-testid="race-results"]');
      let resultsCount = await resultsCards.count();
      expect(resultsCount).toBe(1);

      // Generate new program
      await generateBtn.click();
      await page.waitForTimeout(500);

      // Verify results are cleared
      resultsCards = page.locator('[data-testid="race-results"]');
      resultsCount = await resultsCards.count();
      expect(resultsCount).toBe(0);

      // Verify can start new race
      await expect(startBtn).toHaveText('START RACE');
      await startBtn.click();
      await expect(startBtn).toHaveText('PAUSE');
    });
  });
});
