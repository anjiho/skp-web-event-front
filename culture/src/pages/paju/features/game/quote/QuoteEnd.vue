<script setup>
import { useRouter } from 'vue-router';
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import Button from '../../../shared/components/Button.vue';

import { onMounted } from 'vue';
import { useGameStore } from '../../../app/store/useGameStore.js';
import { useImageDataStore } from '../../../../../store/imageData';
import DownloadButton from '../../../entities/game/DownloadButton.vue';

const imageDataStore = useImageDataStore();

const { isKorean } = useLanguageStore();
const router = useRouter();

const { addGameToCompleted } = useGameStore();

const handleReplayClick = () => {
  router.push({
    name: 'Quote',
    params: { id: 1 },
  });
};

const handleDownloadClick = () => {
  const a = document.createElement('a');
  a.href = imageDataStore.imageData;
  a.download = 'image.png';
  a.click();
};
const handleComplateClick = () => {
  let contentClearArray = localStorage.getItem('contentClearArray');

  if (contentClearArray) {
    contentClearArray = JSON.parse(contentClearArray);
  } else {
    contentClearArray = [];
  }

  if (contentClearArray.length < 4 && !contentClearArray.includes('quote')) {
    contentClearArray.push('quote');
    localStorage.setItem('contentClearArray', JSON.stringify(contentClearArray));
  }

  addGameToCompleted({ id: 1 });
  router.push({
    name: 'MainChat',
    query: {
      completeId: 1,
    },
  });
};

onMounted(() => {
  imageDataStore.getImageData();
  imageDataStore.getCanvasSize();
});
</script>
<template>
  <div class="overlay">
    <div class="image-container">
      <img :src="imageDataStore.imageData" />
      <p class="description text-sm">
        {{
          isKorean
            ? `명언처럼 평화로운 하루가 될거에요!
        사진이 맘에 들면 완료를 누르세요.`
            : `It will be a peaceful day like a saying!
        If you like the picture, press Done.`
        }}
      </p>
      <DownloadButton @click="handleDownloadClick" class="download-button" />
    </div>

    <div class="button-container">
      <Button
        class="white md"
        label-size="text-semi-bold"
        @click="handleReplayClick"
        :label="isKorean ? '다시 시작' : 'Restart'"
      />
      <Button
        class="main md"
        label-size="text-semi-bold"
        @click="handleComplateClick"
        :label="isKorean ? '완료' : 'Done'"
      />
    </div>
  </div>
</template>
<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.image-container {
  position: relative;
  top: 10%;
  width: 70vw;
  height: 70vw;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.generated-image {
  width: 100%;
  height: 100%;
  border-radius: 12px;
}

.loading {
  width: 70vw;
  height: 70vw;
}

.description {
  text-align: center;
}

.button-container {
  position: fixed;
  bottom: 20px;
  display: flex;
  gap: 10px;
}
.download-button {
  position: absolute;
  top: 75%;
  right: -34px;
}
</style>
