<script setup>
import { useRouter } from 'vue-router';
import { useLanguageStore } from '../../../app/store/useLanguageStore';

import Intro from '../../../shared/icons/game/quote/Intro.vue';
import Button from '../../../shared/components/Button.vue';
import { useGameStore } from '../../../app/store/useGameStore';
import { useContentStore } from '../../../app/store/useContentStore';

const router = useRouter();
const { isKorean } = useLanguageStore();
const { getGameById } = useGameStore();
const { setSelectedContent } = useContentStore();
const gameContent = getGameById({ gameId: 1 });

const navigateToLocation = () => {
  router.push({ name: 'Map', params: { id: '2' } });
  setSelectedContent({ content: gameContent });
};

const handleStartGuide = () => {
  router.push({
    name: 'Quote',
    params: { id: 2 },
  });
};
</script>

<template>
  <div class="overlay">
    <div class="centered-image">
      <Intro />
    </div>
    <div class="bottom-bar text-sm">
      <p>{{ isKorean ? '평화 비둘기가 찾아왔어요' : 'The peace dove has arrived' }}</p>
      <p>{{ isKorean ? '오늘의 평화 명언을 확인하세요.' : 'Check out today’s peace quote.' }}</p>

      <div class="button-container">
        <Button
          class="white md"
          label-size="text-semi-bold"
          :label="isKorean ? '길안내' : 'Directions'"
          @click="navigateToLocation"
        />
        <Button
          class="main md"
          label-size="text-semi-bold"
          :label="isKorean ? '시작하기' : 'Start'"
          @click="handleStartGuide"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: calc(var(--vh) * 100);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 7;
}

.centered-image {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;
}

.bottom-bar {
  background-color: var(--color-white);
  width: 100%;
  text-align: center;
  padding: 20px;
  position: absolute;
  bottom: 0;
  border-radius: 16px 16px 0 0;
}

.button-container {
  margin-top: calc(3 * var(--vh));
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>
