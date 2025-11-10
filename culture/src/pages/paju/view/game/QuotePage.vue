<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useImageDataStore } from '../../../../store/imageData';
import { useGameStore } from '../../app/store/useGameStore.js';

import Experience from '../../ar/Experience.js';
import GameHeader from '../../features/game/GameHeader.vue';
import QuoteIntro from '../../features/game/quote/QuoteIntro.vue';
import QuoteReady from '../../features/game/quote/QuoteReady.vue';
import QuoteMain from '../../features/game/quote/QuoteMain.vue';
import QuoteEnd from '../../features/game/quote/QuoteEnd.vue';
import MainLoading from '../../shared/components/MainLoading.vue';

const imageDataStore = useImageDataStore();

let loadingTimer;
const route = useRoute();
const router = useRouter();

const id = computed(() => +route.params?.id);

const experience = ref(null);
const isLoading = ref(true);
const { getGameById } = useGameStore();

const eventName = ref('capture');
const saveImage = (image) => {
  imageDataStore.setImageData(image);
  imageDataStore.setEventName(eventName.value);

  // Assuming the image is in a canvas or an Image element and needs to be converted to a data URL
  let imageDataUrl = image;

  // If the image is an HTMLImageElement or CanvasElement, convert it to a data URL
  if (image instanceof HTMLImageElement || image instanceof HTMLCanvasElement) {
    let canvas = document.createElement('canvas');
    let ctx = canvas.getContext('2d');

    // Set canvas dimensions to the image dimensions
    canvas.width = image.width;
    canvas.height = image.height;

    // Draw the image onto the canvas
    ctx.drawImage(image, 0, 0, image.width, image.height);

    // Get the data URL of the image
    imageDataUrl = canvas.toDataURL();
  }

  // Save the image data URL to local storage
  localStorage.setItem('savedImage', imageDataUrl);

  let canvas = document.querySelector('canvas.webgl');
  let width = canvas.style.width;
  let height = canvas.style.height;
  imageDataStore.setCanvasSize(width, height);

  localStorage.setItem('canvasSize', JSON.stringify({ width, height }));
};

const handleVisibilityChange = () => {
  if (document.hidden) {
    try {
      router.push({
        name: 'Home',
      });
      setTimeout(() => {
        window.location.reload();
      }, 100);
    } catch (e) {
      alert(e);
    }
  }
};
const setVH = () => {
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
};

onMounted(() => {
  if (window.innerHeight > 900) {
    window.innerHeight = 647;
  }
  setVH();
  window.addEventListener('resize', setVH);
  document.addEventListener('visibilitychange', handleVisibilityChange);

  experience.value = new Experience(document.querySelector('canvas.webgl'), saveImage);
  experience.value.resources.on('ready', () => {
    loadingTimer = setTimeout(() => {
      window.switchCamera();
      isLoading.value = false;
    }, 1000);
  });
  experience.value.setQuote();
});

onUnmounted(() => {
  document.removeEventListener('visibilitychange', handleVisibilityChange);
  clearTimeout(loadingTimer);

  experience.value.dispose();
  experience.value.destroy();
});
</script>
<template>
  <main class="quote-page">
    <MainLoading v-if="isLoading" />
    <GameHeader v-if="id !== 3" :title="getGameById({ id: 1 })?.title" :content-id="'1'" />
    <div id="webgl" class="webgl-container">
      <canvas class="webgl"></canvas>
    </div>
    <TransitionGroup name="fade" appear>
      <QuoteIntro v-if="id === 1" />
      <QuoteReady v-if="id === 2" />
      <QuoteMain v-if="id === 3" />
      <QuoteEnd v-if="id === 4" />
    </TransitionGroup>
  </main>
</template>

<style scoped>
.webgl-container {
  height: calc(100 * var(--vh));
  width: 100%;
  position: absolute;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 0;
}

.webgl {
  position: relative;
  outline: none;
}

.quote-page {
  width: 100vw;
  height: calc(100 * var(--vh));
}
</style>
