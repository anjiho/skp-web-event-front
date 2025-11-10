<script setup></script>

<template>
  <div
    id="map"
    :style="{
      width: '100vw',
      height: 'calc(100 * var(--vh))',
    }"
    style="z-index: 0"
  />
</template>

<style scoped>
.pos {
  position: fixed;
  z-index: 999;
  left: 30px;
  top: 200px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
</style>
