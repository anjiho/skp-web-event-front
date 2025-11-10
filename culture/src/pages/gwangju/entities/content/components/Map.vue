<script setup></script>

<template>
  <div
    id="map"
    :style="{
      width: '100vw',
      height: 'calc(65 * var(--vh))',
    }"
    style="z-index: 0"
  ></div>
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
