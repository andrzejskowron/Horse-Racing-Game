# 🏇 Horse Racing Game

**Author:** Andrzej Skowron
**GitHub:** [andrzejskowron/horse-racing-game](https://github.com/andrzejskowron/horse-racing-game)

> An interactive horse racing simulation built with Vue 3, TypeScript, and Vuex for state management.

## Overview

This project is an interactive horse racing game that simulates realistic race conditions with animated horse movements. The application generates a field of 20 unique horses and runs them through 6 sequential races with varying distances, providing an engaging visualization of competitive racing dynamics.

## Features

- **Dynamic Horse Generation**: Creates 20 unique horses with individual colors and condition scores (1-100)
- **Sequential Race Program**: 6 rounds with progressive distances (1200m, 1400m, 1600m, 1800m, 2000m, 2200m)
- **Real-time Animation**: Smooth horse movement using `requestAnimationFrame` for optimal performance
- **Race Controls**: Start, pause, resume, and reset functionality
- **Results Tracking**: Comprehensive display of race outcomes and horse performance
- **Responsive Design**: Clean, modern UI that works across different screen sizes

## Tech Stack

### Core Technologies
- **Vue 3.5.27** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe development with strict mode enabled
- **Vuex 4.1.0** - Centralized state management with namespaced modules
- **Vite** - Next-generation frontend build tool

### Development & Testing
- **Vitest** - Unit testing framework with comprehensive coverage
- **Playwright** - End-to-end testing for user workflows
- **ESLint** - Code quality and consistency enforcement
- **TypeScript Compiler** - Static type checking

### Architecture Patterns
- **Atomic Design** - Component hierarchy (atoms → molecules → organisms → pages)
- **Composables Pattern** - Reusable composition functions for business logic
- **Module Pattern** - Namespaced Vuex store modules

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

```bash
# Clone the repository (if applicable)
git clone https://github.com/andrzejskowron/horse-racing-game-test
cd horse-racing-game

# Install dependencies
npm install
```

### Running the Application

```bash
# Start development server
npm run dev

# The application will be available at http://localhost:5173
```

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## Testing

### Run All Tests
```bash
npm run test
```

### Unit Tests
```bash
# Run unit tests
npm run test:unit

# Run unit tests in watch mode
npm run test:unit:watch

# Run unit tests with UI
npm run test:unit:ui
```

### End-to-End Tests
```bash
# Run E2E tests
npm run test:e2e

# Run E2E tests in UI mode
npm run test:e2e:ui
```

### Code Quality Checks
```bash
# TypeScript type checking
npm run type-check

# ESLint code linting
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── atoms/           # Basic UI elements (Button, Card, Badge, Loader)
│   ├── molecules/       # Composite components (HorseRow, RaceCard, ResultRow)
│   ├── organisms/       # Complex components (HorseList, RaceTrack, RacePanel)
│   └── pages/           # Page-level components (GamePage)
├── composables/         # Reusable composition functions
│   ├── useGameState.ts      # Game state management
│   ├── useRaceAnimation.ts  # Race animation logic
│   └── useRaceControls.ts   # Race control handlers
├── store/
│   ├── modules/         # Vuex store modules
│   │   ├── horses.ts    # Horse state management
│   │   ├── races.ts     # Race schedule management
│   │   └── game.ts      # Game status management
│   └── index.ts         # Store configuration
├── services/
│   └── raceSimulator.ts # Race physics and simulation logic
├── types/               # TypeScript type definitions
├── constants/           # Application constants and configuration
│   ├── gameConfig.ts    # Game-related constants (rounds)
│   ├── horseConfig.ts   # Horse-related constants (colors, counts)
│   ├── raceConfig.ts    # Race-related constants (distances, animation)
│   └── speedConfig.ts   # Speed calculation constants (physics simulation)
├── utils/               # Utility functions
└── __tests__/           # Test files (unit and E2E)
```

## Architecture

### State Management

The application uses Vuex with three namespaced modules:

- **horses**: Manages the list of all horses and currently racing horses
- **races**: Handles race schedule generation and completion tracking
- **game**: Controls game status (idle, ready, racing, paused, completed)

### Component Hierarchy

Following Atomic Design principles:

1. **Atoms**: Reusable UI primitives (Button, Card, Badge, Loader)
2. **Molecules**: Simple component combinations (HorseRow, RaceCard)
3. **Organisms**: Complex, feature-rich components (HorseList, RaceTrack)
4. **Pages**: Full page layouts (GamePage)

### Composables

Business logic is extracted into composables for reusability:

- `useGameState`: Provides reactive access to game state
- `useRaceAnimation`: Manages race animation with requestAnimationFrame
- `useRaceControls`: Handles user interactions (start, pause, reset)

## How to Use

1. **Generate Program**: Click "GENERATE PROGRAM" to create 20 horses and a 6-race schedule
2. **Start Race**: Click "START" to begin the first race
3. **Pause/Resume**: Use "PAUSE" to halt the race, "RESUME" to continue
4. **Next Race**: After a race completes, click "NEXT RACE" to proceed
5. **View Results**: Completed races appear in the "Results" panel
6. **Reset**: Click "RESET" to start over with a new program

## Key Features Explained

### Race Simulation

The race simulator calculates horse speeds based on:
- **Condition Score**: Higher condition = faster base speed
- **Distance**: Longer races favor horses with better endurance
- **Randomness**: Adds unpredictability to each race

### Animation System

Uses `requestAnimationFrame` for smooth 60fps animations:
- Tracks elapsed time and horse positions
- Supports pause/resume with state preservation
- Automatically stops when all horses finish

## Test Coverage

- **Unit Tests**: Components, composables, store modules, services, utilities
- **E2E Tests**: 28+ test scenarios covering full user workflows
- **Coverage**: Comprehensive testing of all critical paths

## Additional Information

This project was created as part of a technical interview assignment.