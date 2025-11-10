<script setup>
const DOCENT_GUIDE = 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/DOCENT_GUIDE.webp';
</script>
<template>
  <div class="svg-overlay">
    <img class="tutorial-image" :src="DOCENT_GUIDE" alt="tutorial-image" />
  </div>
</template>
<style scoped>
.svg-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  pointer-events: none;
  color: var(--color-white);
}

.tutorial-image {
  width: 70vw;
  position: fixed;
  top: 67.5%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>
