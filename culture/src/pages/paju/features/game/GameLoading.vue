<script setup>
import { onMounted, ref } from 'vue';

const NUM_IMAGES = [
  'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/NUM_3.webp',
  'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/NUM_2.webp',
  'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/NUM_1.webp',
  'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/START.webp',
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const imageRef = ref(null);

const updateImageSequence = async () => {
  for (let i = 0; i < NUM_IMAGES.length; i++) {
    imageRef.value = { img: NUM_IMAGES[i], i };
    await delay(1000);
  }
};

onMounted(updateImageSequence);
</script>

<template>
  <div class="loading-overlay">
    <img :src="imageRef?.img" :class="imageRef?.i === 3 ? 'start' : 'number'" alt="" />
  </div>
</template>

<style scoped>
.loading-overlay {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 999;
}
.number {
  width: 64px;
  height: 64px;
  animation: game-pulse 1s ease-in-out infinite;
}
.start {
  width: 280px;
  height: 64px;
  animation: game-pulse 1s ease-in-out infinite;
}
</style>
