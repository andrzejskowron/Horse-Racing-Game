<template>
  <ErrorBoundary>
    <GamePage />
  </ErrorBoundary>
  <ToastContainer />
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue';
import ErrorBoundary from './components/ErrorBoundary.vue';
import ToastContainer from './components/ToastContainer.vue';

const GamePage = defineAsyncComponent(() => import('./components/pages/GamePage.vue'));
</script>

<style lang="scss">
/* Import design tokens */
@use './styles/tokens.scss';

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  width: 100%;
  min-height: 100vh;
}
</style>
