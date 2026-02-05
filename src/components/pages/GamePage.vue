<template>
  <div class="game-page">
    <header class="game-header">
      <h1>Horse Racing</h1>
      <div class="header-actions">
        <Button
          :disabled="isRacing"
          aria-label="Generate new race program with 6 rounds"
          @click="handleGenerateProgram"
        >
          GENERATE PROGRAM
        </Button>
        <Button
          ref="startButtonRef"
          :disabled="!canStartOrPauseRace"
          :variant="isRacing ? 'danger' : 'success'"
          :aria-label="startButtonAriaLabel"
          :aria-pressed="isRacing"
          @click="handleStartPause"
        >
          {{ buttonText }}
        </Button>
        <Button
          :disabled="!canReset"
          variant="secondary"
          aria-label="Reset the current race and clear all results"
          @click="handleReset"
        >
          RESET
        </Button>
      </div>
    </header>

    <div class="game-content">
      <aside class="sidebar-left">
        <HorseList />
      </aside>

      <main class="main-content">
        <RaceTrack />
      </main>

      <aside class="sidebar-right">
        <div class="sidebar-section">
          <RacePanel
            title="Program"
            background-color="var(--color-blue-100)"
            title-color="var(--color-blue-700)"
            :races="schedule"
            :is-result="false"
            empty-message="No race schedule generated yet. Click 'GENERATE PROGRAM' to create a schedule."
          />
        </div>
        <div class="sidebar-section">
          <RacePanel
            title="Results"
            background-color="var(--color-green-100)"
            title-color="var(--color-green-800)"
            :races="completedRaces"
            :is-result="true"
            :is-loading="gameStatus === 'racing'"
            :current-race="currentRace"
            empty-message="No race results yet. Start a race to see results here."
          />
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, defineAsyncComponent } from 'vue';
import { useGameState } from '@/composables/useGameState';
import { useRaceAnimation } from '@/composables/useRaceAnimation';
import { useRaceControls } from '@/composables/useRaceControls';

// Lazy-load components for code-splitting
const Button = defineAsyncComponent(() => import('@/components/atoms/Button.vue'));
const HorseList = defineAsyncComponent(() => import('@/components/organisms/HorseList.vue'));
const RaceTrack = defineAsyncComponent(() => import('@/components/organisms/RaceTrack.vue'));
const RacePanel = defineAsyncComponent(() => import('@/components/organisms/RacePanel.vue'));

// Game state management
const {
  currentRace,
  racingHorses,
  gameStatus,
  allRacesCompleted,
  schedule,
  completedRaces,
  canStartOrPauseRace,
  canReset,
} = useGameState();

// Race animation state
const isRacing = ref(false);
const { startAnimation, stopAnimation } = useRaceAnimation(
  racingHorses,
  currentRace,
  isRacing
);

// Race control actions
const {
  buttonText,
  handleGenerateProgram: originalHandleGenerateProgram,
  handleStartPause,
  handleReset,
} = useRaceControls(
  isRacing,
  currentRace,
  allRacesCompleted,
  gameStatus,
  startAnimation,
  stopAnimation
);

// Accessibility: Focus management
const startButtonRef = ref<InstanceType<typeof Button> | null>(null);

// Accessibility: Dynamic ARIA label for start/pause button
const startButtonAriaLabel = computed(() => {
  const roundText = currentRace.value ? ` race round ${currentRace.value.round}` : '';

  if (isRacing.value) {
    return `Pause${roundText}`;
  }

  if (gameStatus.value === 'paused') {
    return `Resume${roundText}`;
  }

  if (currentRace.value && currentRace.value.status === 'completed') {
    return 'Start next round';
  }

  return `Start${roundText}`;
});

// Enhanced handleGenerateProgram with focus management
const handleGenerateProgram = () => {
  originalHandleGenerateProgram();

  // Move focus to start button after program generation
  nextTick(() => {
    const buttonElement = startButtonRef.value?.$el as HTMLElement | undefined;
    buttonElement?.focus();
  });
};

// Accessibility: Global keyboard shortcut for SPACEBAR to start/pause
const handleGlobalKeydown = (event: KeyboardEvent) => {
  // Only trigger if SPACEBAR is pressed and not in an input field
  if (event.code === 'Space' && event.target instanceof HTMLElement) {
    const tagName = event.target.tagName.toLowerCase();
    // Don't trigger if user is typing in an input, textarea, or button
    if (tagName === 'input' || tagName === 'textarea' || tagName === 'button') {
      return;
    }

    // Only trigger if the start/pause button is enabled
    if (canStartOrPauseRace.value) {
      event.preventDefault(); // Prevent page scroll
      handleStartPause();
    }
  }
};

onMounted(() => {
  // Initialize with horses on mount
  handleGenerateProgram();

  // Add global keyboard listener for SPACEBAR
  window.addEventListener('keydown', handleGlobalKeydown);
});

onUnmounted(() => {
  // Clean up keyboard listener
  window.removeEventListener('keydown', handleGlobalKeydown);
});
</script>

<style scoped lang="scss">
@use '@/styles/breakpoints' as *;

.game-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-background);
}

.game-header {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: var(--color-white);
  padding: var(--spacing-fluid-md) var(--spacing-fluid-xl);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-4);
  box-shadow: var(--shadow-md);
}

.game-header h1 {
  margin: 0;
  font-size: clamp(20px, 5vw, 28px);
  font-weight: var(--font-weight-bold);
  text-shadow: var(--shadow-text);
}

.header-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-fluid-md);
  justify-content: flex-end;
}

/* Mobile First - Base Layout (< 640px) */
.game-content {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto auto auto;
  gap: var(--spacing-3);
  padding: var(--spacing-3);
  max-width: 2000px;
  margin: 0 auto;
  width: 100%;
  height: auto;
  overflow: visible;
}

.sidebar-left {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  overflow-y: visible;
}

.sidebar-right {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-4);
  overflow-y: visible;
}

.sidebar-section {
  min-height: 0; /* Allow sections to shrink */
}

.main-content {
  display: flex;
  flex-direction: column;
}

/* Small Mobile */
@media (min-width: $breakpoint-xs) {
  .game-content {
    gap: var(--spacing-4);
    padding: var(--spacing-4);
  }
}

/* Large Mobile / Small Tablet */
@media (min-width: $breakpoint-sm) {
  .sidebar-right {
    grid-template-columns: 1fr 1fr;
  }

  .game-header {
    flex-wrap: nowrap;
  }
}

/* Tablet - Stacked Layout */
@media (min-width: $breakpoint-md) and (max-width: $breakpoint-lg - 1) {
  .game-content {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    height: auto;
    gap: var(--spacing-4);
  }

  .sidebar-left {
    grid-column: 1 / 2;
    grid-row: 1 / 2;
    overflow-y: visible;
  }

  .main-content {
    grid-column: 1 / 2;
    grid-row: 2 / 3;
  }

  .sidebar-right {
    grid-column: 1 / 2;
    grid-row: 3 / 4;
    grid-template-columns: 1fr 1fr;
    overflow-y: visible;
  }

  .sidebar-section {
    min-height: 300px;
  }
}

/* Desktop - 3 Column Compact with Stacked Sidebar */
@media (min-width: $breakpoint-lg) {
  .game-content {
    grid-template-columns: minmax(250px, 1fr) minmax(400px, 2fr) minmax(280px, 1fr);
    grid-template-rows: auto;
    height: calc(100vh - 100px);
    overflow: hidden;
  }

  .sidebar-left {
    grid-column: auto;
    grid-row: auto;
    overflow-y: auto;
  }

  .main-content {
    grid-column: auto;
    grid-row: auto;
  }

  .sidebar-right {
    grid-column: auto;
    grid-row: auto;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr; /* Split into two equal rows */
    overflow-y: hidden; /* Prevent scrolling on container */
    gap: var(--spacing-4);
  }

  .sidebar-section {
    overflow-y: auto; /* Each section scrolls independently */
    min-height: 0; /* Allow sections to shrink */
    max-height: 100%; /* Prevent overflow */
  }
}

/* Large Desktop - Keep Stacked Layout */
@media (min-width: $breakpoint-xl) and (max-width: $breakpoint-xxl - 1) {
  .game-content {
    grid-template-columns: minmax(320px, 400px) minmax(500px, 1fr) minmax(350px, 1fr);
  }
}

/* Extra Large Desktop - Side-by-Side Layout */
@media (min-width: $breakpoint-xxl) {
  .game-content {
    grid-template-columns: minmax(320px, 400px) minmax(500px, 1fr) minmax(400px, 800px);
  }

  .sidebar-right {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto; /* Reset to auto for side-by-side layout */
    overflow-y: auto; /* Container scrolls when side-by-side */
  }

  .sidebar-section {
    overflow-y: visible; /* Sections don't scroll individually when side-by-side */
    max-height: none; /* Remove height constraint */
  }
}

/* Ultra-wide - Fixed Optimal */
@media (min-width: $breakpoint-2xl) {
  .game-content {
    grid-template-columns: 400px 1fr 800px;
  }
}

/* Mobile Header Adjustments */
@media (max-width: $breakpoint-sm) {
  .game-header {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
  }

  .header-actions {
    justify-content: center;
    width: 100%;
  }

  .header-actions > * {
    flex: 1 1 auto;
    min-width: 100px;
  }
}
</style>
