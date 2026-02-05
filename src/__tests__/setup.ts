import { vi } from 'vitest';

// Global mock for vuex that preserves all exports
// This allows createStore to work normally for component tests
// while allowing useStore to be mocked in composable tests
vi.mock('vuex', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vuex')>();
  return {
    ...actual,
  };
});
