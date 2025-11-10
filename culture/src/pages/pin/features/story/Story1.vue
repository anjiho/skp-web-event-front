<script setup>
import { onBeforeUnmount, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import src from '../../app/constants/getImage';
import { delay } from '../../lib/delay';

const router = useRouter();
const controller = new AbortController();
const handleNextStep = () => {
  router.push({
    name: 'Story',
    params: {
      step: 2,
    },
  });
};
onMounted(async () => {
  try {
    await delay(3000, controller);
    handleNextStep();
  } catch (error) {
    console.error('타이머가 중단되었습니다:', error.message);
  }
});

onBeforeUnmount(() => {
  controller.abort();
});
</script>

<template>
  <main @click="handleNextStep" class="story-page">
    <img class="story-image" :src="src.STORY_1" />
    <div class="text-container">
      <p class="text danjung-font x-center">
        {{
          `"소망을 이루어주는 신비한 나무에
        대해 들어본 적 있니?"`
        }}
      </p>
    </div>
  </main>
</template>

<style scoped>
.story-page {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: black;
}

.story-image {
  width: 100%;
  height: 76%;
  transition: opacity 0.5s ease;
}

.fade {
  opacity: 0;
}

.text-container {
  position: absolute;
  width: 100%;
  height: 42%;
  left: 0px;
  bottom: 0;
  background: linear-gradient(180deg, rgba(26, 61, 98, 0) 0%, rgba(16, 35, 79, 0.6) 13.55%, #05093c 33.88%);
}

.text {
  position: absolute;
  bottom: 25%;
  width: 100%;
  color: #ffffff;
  line-height: 24px;
  font-size: 16px;
}
</style>
