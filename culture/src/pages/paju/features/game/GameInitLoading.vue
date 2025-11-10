<script setup>
import { onMounted } from 'vue';

onMounted(() => {
  const loadingBlocks = document.querySelectorAll('.loading-block');
  loadingBlocks.forEach((block) => {
    block.style.setProperty('--random-speed', Math.random() * 1.5 + 0.5);
    block.style.setProperty('--random-delay', Math.random() * 3);
    block.style.setProperty('--random-scale', Math.random() * 0.2);
  });
});
</script>
<template>
  <div class="game-init-loading-container">
    <article class="loading-block center" />
  </div>
</template>
<style scoped>
.game-init-loading-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100 * var(--vh));
  background-color: var(--color-light-20);
  z-index: 999;
}
.loading-block {
  background-color: var(--color-light-30);
  border-radius: 15px;
  animation: pulse 2s infinite;
  animation-duration: calc(0.8s + 0.4s * var(--random-speed));
  animation-delay: calc(0.2s * var(--random-delay));
  transform: scale(calc(1 + var(--random-scale)));
}
.center {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  --random-speed: 1;
  --random-delay: 1;
  --random-scale: 0;
}

.bottom {
  position: fixed;
  top: 90%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90%;
  height: 120px;
  --random-speed: 1.2;
  --random-delay: 1.5;
  --random-scale: 0.2;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.7;
  }
  50% {
    opacity: 1;
  }
}
</style>
