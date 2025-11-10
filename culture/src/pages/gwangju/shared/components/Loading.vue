<script setup>
import { MAIN_LOADING } from '../resources/main';
</script>
<template>
  <main class="loading-page">
    <img class="logo-image" :src="MAIN_LOADING" alt="loading-logo" />
  </main>
</template>
<style scoped>
.loading-page {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 100%;
  gap: 10px;
  height: 100%;
  position: fixed;
  z-index: 999;
  background-color: var(--color-white);
}
.background-image {
  position: fixed;
  width: 100%;
  height: calc(100 * var(--vh));
  z-index: -1;
}
.logo-image {
  width: 120px;
  height: 120px;
}
</style>
