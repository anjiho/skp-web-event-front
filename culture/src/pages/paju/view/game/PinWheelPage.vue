<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import PinWheelSelect from '../../features/game/pinwheel/PinWheelSelect.vue';
import PinWheelMain from '../../features/game/pinwheel/PinWheelMain.vue';
import PinWheelEnd from '../../features/game/pinwheel/PinWheelEnd.vue';
import Experience from '../../ar/Experience.js';
import GameHeader from '../../features/game/GameHeader.vue';
import MainLoading from '../../shared/components/MainLoading.vue';

import PinWheelIntro from '../../features/game/pinwheel/PinWheelIntro.vue';
import { useGameStore } from '../../app/store/useGameStore.js';
let loadingTimer;
const { isKorean } = storeToRefs(useLanguageStore());
const route = useRoute();
const router = useRouter();

const id = computed(() => +route.params?.id);
const { getGameById } = useGameStore();

const experience = ref(null);
const isLoading = ref(true);

const setSticker = () => {
  experience.value.world.setSticker();
};

const disposeSticker = () => {
  experience.value.world.dispose();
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
  experience.value = new Experience(document.querySelector('canvas.webgl'));
  experience.value.resources.on('ready', () => {
    loadingTimer = setTimeout(() => {
      isLoading.value = false;
    }, 1000);
  });
  experience.value.setPinWheel();
});

onUnmounted(() => {
  clearTimeout(loadingTimer);

  experience.value.dispose();
  experience.value.destroy();
});
</script>

<template>
  <main class="pinwheel-page">
    <MainLoading v-if="isLoading" />
    <GameHeader :title="getGameById({ id: 3 })?.title" :content-id="'3'" />
    <div id="webgl" class="webgl-container">
      <canvas class="webgl"></canvas>
    </div>
    <TransitionGroup name="fade" appear>
      <PinWheelIntro key="pin-wheel-select" v-if="id === 1" />
      <PinWheelSelect key="pin-wheel-select" v-if="id === 2" @setSticker="setSticker" />
      <PinWheelMain key="pin-wheel-main" v-if="id === 3" @disposeSticker="disposeSticker" />
      <PinWheelEnd key="pin-wheel-end" v-if="id === 4" :isKorean="isKorean" />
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

.pinwheel-page {
  width: 100vw;
  height: calc(100 * var(--vh));
}
</style>
