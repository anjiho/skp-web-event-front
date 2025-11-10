<script setup>
import { defineProps } from 'vue';
import { useRouter } from 'vue-router';
import Intro from '../../../shared/icons/game/bell/intro.vue';
import Button from '../../../shared/components/Button.vue';
import { useGameStore } from '../../../app/store/useGameStore';
import { useContentStore } from '../../../app/store/useContentStore';

const { getGameById } = useGameStore();
const { setSelectedContent } = useContentStore();

const router = useRouter();
const gameContent = getGameById({ gameId: 2 });

const props = defineProps({
  isKorean: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(['navigateToLocation', 'handleStartGuide']);

const navigateToLocation = () => {
  emit('navigateToLocation');
  setSelectedContent({ content: gameContent });
};

const handleStartGuide = () => {
  router.push({ name: 'Bell', params: { id: '2' } });
};
</script>

<template>
  <div class="overlay">
    <div class="centered-image">
      <Intro />
    </div>
    <div class="bottom-bar text-sm">
      <p v-if="props.isKorean">핸드폰을 좌우로 움직여</p>
      <p v-else>Move your phone left and right</p>
      <p v-if="props.isKorean">AR 공간에서 떨어지는 종을 맞춰보세요.</p>
      <p v-else>Try to catch the falling bell in the AR space.</p>
      <div class="button-container">
        <Button
          class="white md"
          label-size="text-semi-bold"
          :label="props.isKorean ? '길안내' : 'Directions'"
          @click="navigateToLocation"
        />
        <Button
          class="main md"
          label-size="text-semi-bold"
          :label="props.isKorean ? '시작하기' : 'Start'"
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
