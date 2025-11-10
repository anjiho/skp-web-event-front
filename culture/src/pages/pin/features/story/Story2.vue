<script setup>
import { onBeforeUnmount, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { delay } from '../../lib/delay';
import src from '../../app/constants/getImage';
const router = useRouter();
const controller = new AbortController();
const handleNextStep = () => {
  router.push({
    name: 'Story',
    params: {
      step: 3,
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
    <img class="story-image" :src="src.STORY_2" />
    <div class="text-container">
      <p class="text danjung-font x-center">
        {{
          `"이야기에 따르면,
        특별한 마법의 씨앗을 지도에 표시된
        시작의 장소에 심어야
        그 나무가 나타난다고 해."`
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
  background: linear-gradient(180deg, rgba(0, 98, 65, 0) 0%, rgba(0, 98, 65, 0.6) 13.55%, #006241 33.88%);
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
