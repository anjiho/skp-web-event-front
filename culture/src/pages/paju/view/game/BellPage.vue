<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import MainLoading from '../../shared/components/MainLoading.vue';
import Experience from '../../ar/Experience.js';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import BellIntro from '../../features/game/bell/BellIntro.vue';
import BellMain from '../../features/game/bell/BellMain.vue';
import BellEnd from '../../features/game/bell/BellEnd.vue';
import GameHeader from '../../features/game/GameHeader.vue';
import ContentEnd from '../../features/docent/ContentEnd.vue';
import { useGameStore } from '../../app/store/useGameStore.js';

let loadingTimer;
const { getGameById } = useGameStore();
const router = useRouter();
const route = useRoute();

const { isKorean } = storeToRefs(useLanguageStore());

const experience = ref(null);

const contentId = ref('3');

const isPage = computed(() => Number(route.params.id));

const isEndVisible = ref(false);
const isLoading = ref(true);

const handleContentInit = () => {
  isEndVisible.value = false;
};
const navigateToLocation = () => {
  router.push({
    name: 'Map',
    query: { contentId: contentId.value },
  });
};

onMounted(() => {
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
    <MainLoading v-if="isLoading" />
    <GameHeader :title="getGameById({ id: 2 })?.title" :content-id="'2'" />

    <div id="webgl" class="webgl-container">
      <canvas class="webgl"></canvas>
    </div>

    <TransitionGroup name="fade" appear>
      <BellIntro key="bell-intro" v-if="isPage == 1" :isKorean="isKorean" @navigateToLocation="navigateToLocation" />
      <BellMain key="bell-main" v-if="isPage == 2" :isKorean="isKorean" />
      <BellEnd key="bell-end" v-if="isPage == 3" :isKorean="isKorean" />
      <ContentEnd key="bell-content-end" v-if="isEndVisible" @content-init="handleContentInit" :contentId="contentId" />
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
