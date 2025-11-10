<script setup>
import { computed, onMounted, ref, onBeforeUnmount, watch } from 'vue';
import ContentCard from '../../entities/content/ContentCard.vue';
import Guide from '../../entities/home/Guide.vue';
import { useMainContentStore } from '../../app/store/useMainContentStore';
import ThreeCanvas2 from '../../shared/components/ThreeCanvas2.vue';
import { useTemplateStore } from '../../app/store/useTemplateStore';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useGameStore } from '../../app/store/useGameStore';
import ModelBackground from '../../shared/icons/ModelBackground.vue';
import MainLoading from '../../shared/components/MainLoading.vue';
import ModelLoading from '../../shared/components/ModelLoading.vue';

const { homePageTemplte: template } = storeToRefs(useTemplateStore());
const { mainContentList, onboardingContent, complateMainContentListRef } = storeToRefs(useMainContentStore());
const { gameListRef, complateGameContentListRef } = storeToRefs(useGameStore());

const { isKorean } = storeToRefs(useLanguageStore());

const isLoading = ref(true);

const threeCanvasRef = ref(null);
const currentIndex = ref(0);
const docentCharacter = ref(localStorage.getItem('docentCharacter') || 'bear');
const myCharacter = ref(localStorage.getItem('myCharacter') || 'bearBlue');

const threeCanvasModelId = computed(() => {
  return docentCharacter.value === 'bear' ? 'bearModel' : 'otterModel';
});

const threeCanvasModelSize = computed(() => {
  return docentCharacter.value === 'bear' ? '0.6' : '0.5';
});

const flag = ref(localStorage.getItem('isFirst'));
let intervalId = null;

function splitIntoChunks(text, maxLength) {
  const words = text.split(' ');
  const chunks = [];
  let currentChunk = '';

  words.forEach((word) => {
    if ((currentChunk + ' ' + word).trim().length > maxLength) {
      if (currentChunk) {
        chunks.push(currentChunk);
      }
      currentChunk = word;
    } else {
      currentChunk = (currentChunk + ' ' + word).trim();
    }
  });

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks;
}

const onboardingChunks = computed(() => {
  const cleanedText = onboardingContent.value.docent.replaceAll('\n', ' ').trim();

  return splitIntoChunks(cleanedText, isKorean.value ? 87 : 123);
});

const displayOnboarding = computed(() => {
  if (flag.value === 'true') {
    return [
      isKorean.value
        ? `안녕하세요. 임진각 평화누리 AI 도슨트 가이드입니다. 평화와 바람이 머무는 곳 '임진각 평화누리'에 오신 걸 환영합니다.`
        : `Hello! I'm your AI docent guide of Imjingak Pyeonghwa-Nuri! Welcome to 'Imjingak Pyeonghwa-Nuri,' where peace and the breeze meet.`,
    ];
  }
  return [onboardingChunks.value[currentIndex.value]] || [];
});

const displayContentList = computed(() => {
  try {
    const myCharacter = localStorage.getItem('myCharacter');
    const charColorList = ['Blue', 'Red', 'Green', 'Yellow'];

    const charColor = charColorList.find((color) => myCharacter?.includes(color));

    const filterContents = (contents, isMatch, completedList) =>
      contents.filter((content) =>
        isMatch
          ? content.char === charColor && !completedList.includes(content.id)
          : content.char !== charColor && !completedList.includes(content.id)
      );
    const matchMainContent = filterContents(mainContentList.value, true, complateMainContentListRef.value);
    const otherMainContent = filterContents(mainContentList.value, false, complateMainContentListRef.value);

    const matchGameContent = filterContents(gameListRef.value, true, complateGameContentListRef.value);
    const otherGameContent = filterContents(gameListRef.value, false, complateGameContentListRef.value);

    const completedMainContent = mainContentList.value.filter((content) =>
      complateMainContentListRef.value.includes(content.id)
    );

    const completedGameContent = gameListRef.value.filter((content) =>
      complateGameContentListRef.value.includes(content.id)
    );

    return [
      ...matchMainContent,
      ...matchGameContent,
      ...otherMainContent,
      ...otherGameContent,
      ...completedMainContent,
      ...completedGameContent,
    ];
  } catch (error) {
    console.error(error);
    return [...mainContentList.value, ...gameListRef.value];
  }
});

function handleOnboarding() {
  if (threeCanvasRef.value) {
    const audioType = 'onboarding';
    threeCanvasRef.value.soundPlay(0, audioType);
    threeCanvasRef.value.animationPlay();
  }

  intervalId = setInterval(
    () => {
      currentIndex.value += 1;
      if (currentIndex.value >= onboardingChunks.value.length) {
        currentIndex.value = 0;
      }
    },
    isKorean.value ? 11500 : 10000
  );
}

watch(isKorean, () => {
  threeCanvasRef.value.soundStop();

  currentIndex.value = 0;

  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }

  setTimeout(() => {
    if (flag.value !== 'true') {
      handleOnboarding();
    }
  }, 1000);
});

onMounted(() => {
  flag.value = localStorage.getItem('isFirst');

  if (flag.value !== 'true' && !document.hidden) {
    localStorage.setItem('isFirst', 'true');

    setTimeout(() => {
      isLoading.value = false;
      handleOnboarding();
    }, 4000);
  } else {
    isLoading.value = false;
  }
});

onBeforeUnmount(() => {
  if (intervalId) {
    clearInterval(intervalId);
  }
});

const getLoadingComponent = computed(() => {
  return flag.value !== 'true' ? ModelLoading : MainLoading;
});
</script>

<template>
  <section class="main-section scroll">
    <component v-if="isLoading" :is="getLoadingComponent" />

    <article class="main-model-container">
      <Guide :guideList="displayOnboarding" />
      <ModelBackground class="background" />
      <ThreeCanvas2
        ref="threeCanvasRef"
        top="calc(28 * var(--vh))"
        left="50%"
        size-x="1.5"
        size-y="1.5"
        :model-id="myCharacter"
        model-size="0.6"
        :model-two-id="threeCanvasModelId"
        :model-two-size="threeCanvasModelSize"
      />
    </article>
    <article class="main-content-list">
      <p class="main-content-list-title text-lg text-semi-bold">{{ template.contentHeader }}</p>
      <ContentCard v-for="(content, index) of displayContentList" :key="index" :content="content" />
    </article>
  </section>
</template>
<style scoped>
.main-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  background-color: var(--color-primary-100);
}

.main-guide {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.main-model-container {
  padding-top: 52px;
  overflow: hidden;
  position: relative;
  max-width: 100%;
  min-height: calc(45 * var(--vh));
  display: flex;
  flex-direction: column;
  touch-action: none;
}

.main-content-list {
  width: 100%;
  padding: 12px 16px 0 16px;
  margin-bottom: 12vh;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: var(--color-primary-100);
}

.background {
  position: absolute;
  min-width: 80vh;
  height: 40vh;
  overflow-x: hidden;
  top: 0;
  left: -33%;
  overflow-x: hidden;
  touch-action: none;
}
</style>
