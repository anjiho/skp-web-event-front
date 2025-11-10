<script setup>
import { useRouter } from 'vue-router';
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import { useGameStore } from '../../../app/store/useGameStore';
import { useContentStore } from '../../../app/store/useContentStore';

import Intro from '../../../shared/icons/game/stone/Intro.vue';
import Button from '../../../shared/components/Button.vue';

const { isKorean } = useLanguageStore();
const { getGameById } = useGameStore();
const { setSelectedContent } = useContentStore();

const gameContent = getGameById({ gameId: 4 });

const router = useRouter();

const navigateToLocation = () => {
  router.push({ name: 'Map', params: { type: 2, id: 2 } });
  setSelectedContent({ content: gameContent });
};

const handleStartGuide = () => {
  router.push({
    name: 'Stone',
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
      <p>{{ isKorean ? '10초동안 얼굴을 움직여' : 'Move your face for 10 seconds' }}</p>
      <p>{{ isKorean ? '소원 돌탑을 쌓아보세요' : 'Build a wishing stone tower' }}</p>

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
  z-index: 100;
  background-color: var(--color-dark-40);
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
