<script setup>
import { ref, onMounted } from 'vue';
import { S3 } from '../../app/constants/CONFIG';
import LogoIcon from '../icons/paju/LogoIcon.vue';
import { delay } from '../lib/delay';

const guideModel = localStorage.getItem('docentCharacter');
const charModel = localStorage.getItem('myCharacter');

const isLogo = ref(true);

onMounted(async () => {
  await delay(1500);
  isLogo.value = false;
});
</script>

<template>
  <div class="model-loading-container">
    <div v-if="isLogo" class="logo fade-out">
      <LogoIcon />
    </div>
    <section class="guide-section" :class="{ 'slide-up': !isLogo }">
      <div class="text-container text-lg text-bold">
        <p class="text">가이드가 배정되었어요!</p>
        <p class="text">임진각 평화누리로 이동합니다.</p>
      </div>

      <div v-if="!isLogo" class="loading-dots fade-in">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </section>
    <video class="char-loading" autoplay muted playsinline :src="`${S3}/LOADING/${guideModel}/${charModel}.mp4`" />
  </div>
</template>

<style scoped>
.model-loading-container {
  position: fixed;
  width: 100vw;
  height: 100vh;
  top: 0;
  left: 0;
  z-index: 999;
  background-color: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
}
.char-loading {
  position: relative;
}

.guide-section {
  position: fixed;
  top: 20%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transition: transform 2s ease-out;
  animation: bounce 1s infinite;
}

.guide-section.slide-up {
  transform: translate(-50%, -70%);
}

.text-container {
  width: 100vw;
  text-wrap: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
}

.text {
  width: 100%;
  text-align: center;
}
.logo {
  position: fixed;
  top: 10%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 28px;
  height: 28px;
  margin-bottom: 5px;
  animation: fade-out 1s forwards;
}

.loading-dots {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  opacity: 0;
  animation: fade-in 1s forwards;
}

.loading-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--color-primary-400);
  animation: fade 1.5s infinite;
}

.loading-dots span:nth-child(1) {
  animation-delay: 0s;
}

.loading-dots span:nth-child(2) {
  animation-delay: 0.3s;
}

.loading-dots span:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes fade {
  0%,
  100% {
    background-color: var(--color-primary-900);
    opacity: 1;
    transform: scale(1.2);
  }
  50% {
    background-color: var(--color-primary-400);
    opacity: 0.5;
    transform: scale(0.8);
  }
}

@keyframes fade-out {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

@keyframes fade-in {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
