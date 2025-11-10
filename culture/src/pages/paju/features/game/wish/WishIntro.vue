<script setup>
import { defineProps } from 'vue';
import { useRouter } from 'vue-router';
import Intro from '../../../shared/icons/game/wish/intro.vue';
import Button from '../../../shared/components/Button.vue';
import { useGameStore } from '../../../app/store/useGameStore';
import { useContentStore } from '../../../app/store/useContentStore';

const router = useRouter();
const { getGameById } = useGameStore();
const { setSelectedContent } = useContentStore();
const gameContent = getGameById({ gameId: 0 });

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
  router.push({ name: 'Wish', params: { id: '2' } });
};
</script>

<template>
  <div class="overlay">
    <div class="centered-image">
      <Intro />
    </div>
    <div class="bottom-bar text-sm">
      <p v-if="props.isKorean">망배단 앞에서 그리운 것을 떠올리고 적어주세요.</p>
      <p v-else>Write down something missing from your wish board.</p>
      <p v-if="props.isKorean">생성형 AI가 그려볼게요.</p>
      <p v-else>Let's see what the generative AI draws.</p>
      <div class="button-group">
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
  background-color: transparent;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: black;
  z-index: 7;
  padding-bottom: 16px;
  box-sizing: border-box;
  border-radius: 24px 24px 0 0;
}

.centered-image {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;
}

.bottom-bar {
  background-color: white;
  width: 100%;
  text-align: center;
  padding: calc(3 * var(--vh)) 20px 20px 20px;
  box-sizing: border-box;
  position: absolute;
  bottom: 0;
  border-radius: 16px 16px 0 0;
}

.bottom-bar p {
  color: black;
  text-align: center;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.5px;
  margin: 0;
}

.button-group {
  margin-top: calc(3 * var(--vh));
  display: flex;
  justify-content: center;
  gap: 10px;
}

.button {
  width: 144px;
  height: 46px;
  cursor: pointer;
  border-radius: 4px;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: -0.5px;
  white-space: nowrap;
}

.button-one {
  color: var(--color-black);
  border: 1px solid var(--color-primary-400);
  border-radius: 40px;
}

.button-two {
  background-color: var(--color-primary-400);
  color: var(--color-white);
  border-radius: 40px;
}
</style>
