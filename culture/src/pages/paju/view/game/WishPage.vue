<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';

import GameHeader from '../../features/game/GameHeader.vue';
import ContentEnd from '../../features/docent/ContentEnd.vue';
import MainLoading from '../../shared/components/MainLoading.vue';

import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import Experience from '../../ar/Experience.js';
import WishIntro from '../../features/game/wish/WishIntro.vue';
import WishMain from '../../features/game/wish/WishMain.vue';
import WishEnd from '../../features/game/wish/WishEnd.vue';
import { useGameStore } from '../../app/store/useGameStore.js';

let loadingTimer;

const router = useRouter();
const route = useRoute();

const { isKorean } = storeToRefs(useLanguageStore());

const experience = ref(null);
const isLoading = ref(true);

const { getGameById } = useGameStore();

const contentId = ref('5');

const isPage = computed(() => Number(route.params.id));

const isEndVisible = ref(false);

const handleContentInit = () => {
  isEndVisible.value = false;
};
const navigateToLocation = () => {
  router.push({
    name: 'Map',
    query: { contentId: contentId.value },
  });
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
  experience.value.setQuote();
});

onUnmounted(() => {
  clearTimeout(loadingTimer);

  experience.value.dispose();
  experience.value.destroy();
});
</script>
<template>
  <div>
    <GameHeader :title="getGameById({ id: 0 })?.title" :content-id="'0'" />
    <div id="webgl" class="webgl-container">
      <canvas class="webgl"></canvas>
    </div>
    <MainLoading v-if="isLoading" />

    <TransitionGroup name="fade">
      <WishIntro key="wish-intro" v-if="isPage == 1" :isKorean="isKorean" @navigateToLocation="navigateToLocation" />
      <WishMain key="wish-main" v-if="isPage == 2" :isKorean="isKorean" />
      <WishEnd key="wish-intro" v-if="isPage == 3" :isKorean="isKorean" />
      <ContentEnd key="wish-content-end" v-if="isEndVisible" @content-init="handleContentInit" :contentId="contentId" />
    </TransitionGroup>
  </div>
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
}

.webgl {
  position: relative;
  outline: none;
}
</style>
