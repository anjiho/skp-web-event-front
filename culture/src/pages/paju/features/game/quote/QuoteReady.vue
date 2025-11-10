<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import Button from '../../../shared/components/Button.vue';
import BackIcon from '../../../shared/icons/BackIcon.vue';
import Pigeon from '../../../shared/icons/game/quote/Pigeon.vue';
import Tree from '../../../shared/icons/game/quote/Tree.vue';

const controller = new AbortController();

const delay = (ms, signal) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      resolve();
    }, ms);

    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new Error('클리어 에러'));
    });
  });
};

const router = useRouter();
const { isKorean } = useLanguageStore();
const isMessage = ref(false);
const isPigeon = ref(false);
const isButtonActive = computed(() => {
  if (isMessage.value === true && isPigeon.value === true) {
    return true;
  } else {
    return false;
  }
});

const handleNextClick = () => {
  router.push({
    name: 'Quote',
    params: { id: 3 },
  });
};
const handlePrevClick = () => {
  router.push({
    name: 'Quote',
    params: { id: 1 },
  });
};

onMounted(async () => {
  try {
    await delay(500, controller.signal);
    isMessage.value = true;

    await delay(2000, controller.signal);
    isPigeon.value = true;
  } catch (error) {
    console.error(error.message);
  }
});
</script>
<template>
  <div class="quote-ready">
    <div class="message-container" :class="isMessage ? 'message-container-active' : 'message-container-prev'">
      <p class="message normal-14px">
        {{ isKorean ? '띵동! 평화 명언이 배달됐습니다 💌' : 'Ding-dong! Peace wise saying has been delivered 💌' }}
      </p>
    </div>
    <div class="main-container">
      <Pigeon v-if="isPigeon" class="pigeon" />

      <Tree class="tree" />
    </div>
    <div class="bottom-bar">
      <Button @click="handlePrevClick" :icon="BackIcon" class="back-button button" />
      <Button
        @click="handleNextClick"
        label="평화 명언 보기"
        class="md button"
        :class="isButtonActive ? 'main' : 'disable'"
        :disabled="!isButtonActive"
      />
    </div>
  </div>
</template>
<style scoped>
.message-container-prev {
  transform: translate(-50%, -300%);
}

.message-container-active {
  transform: translate(-50%, -50%);
}

.message-container {
  position: fixed;
  top: 15%;
  left: 50%;
  padding: 20px 20px;
  width: 90vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-white);
  border-radius: 32px;
  transition: all 1s;
  z-index: 999;
}

.message {
  width: 100%;
  text-align: center;
}

.main-container {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.pigeon {
  position: absolute;
  top: -125px;
}

.tree {
  position: absolute;
  top: 50px;
}

.bottom-bar {
  position: absolute;
  bottom: 0px;
  width: 100%;
  height: 78px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(18, 18, 18, 0.5);
}

.back-button {
  position: absolute;
  width: 38px;
  height: 38px;
  left: 10px;
  background-color: var(--color-dark-40);
  border-radius: 50%;
}
</style>
