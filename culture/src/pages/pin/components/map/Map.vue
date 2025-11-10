<script setup>
import { onMounted } from 'vue';

onMounted(() => {
  const mapElement = document.getElementById('map');
  if (mapElement) {
    mapElement.style.width = '100vw';
    mapElement.style.height = '100vh';
  }
});
</script>

<template>
  <div
    id="map"
    :style="{
      width: '100vw',
      height: '100vh',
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
