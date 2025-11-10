<script setup>
import { useRouter } from 'vue-router';
import { useLanguageStore } from '../../../app/store/useLanguageStore';

import { useGameStore } from '../../../app/store/useGameStore';
import { useContentStore } from '../../../app/store/useContentStore';

import Intro from '../../../shared/icons/game/pinwheel/Intro.vue';
import Button from '../../../shared/components/Button.vue';

const { isKorean } = useLanguageStore();

const { getGameById } = useGameStore();
const { setSelectedContent } = useContentStore();

const router = useRouter();
const gameContent = getGameById({ gameId: 3 });

const navigateToLocation = () => {
  router.push({ name: 'Map', params: { id: '2' } });

  setSelectedContent({ content: gameContent });
};

const handleStartGuide = () => {
  router.push({
    name: 'PinWheel',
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
      <p>{{ isKorean ? '나만의 바람개비를 꾸며보세요.' : 'Please refer to my own pinwheel.' }}</p>
      <p>{{ isKorean ? '입김을 불면 바람개비가 돌아갑니다.' : 'When you blow on it, the pinwheel turns.' }}</p>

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
