<script setup>
import { useRouter } from 'vue-router';
import { onMounted, ref } from 'vue';
import Button from '../../shared/components/Button.vue';
import { useModelStore } from '../../shared/lib/useModelStore';
import { storeToRefs } from 'pinia';
import { useAudioStore } from '../../shared/lib/useAudioStore';
import { delay } from '../../shared/lib/delay';

const modelStore = useModelStore();
const { preLoadAllModels } = modelStore;
const { isModelLoaded } = storeToRefs(modelStore);

const audioStore = useAudioStore();
const { loadOnboardingAndIntroAudio } = audioStore;
const { isAudioLoaded } = storeToRefs(audioStore);

const isRequreLoading = ref(true);

const router = useRouter();
const handleStartClick = () => {
  router.push('/keyword');
};

const getRandomCharacter = () => {
  const characters = ['bear', 'otter'];
  const randomIndex = Math.floor(Math.random() * characters.length);
  return characters[randomIndex];
};

onMounted(async () => {
  preLoadAllModels();
  loadOnboardingAndIntroAudio();

  localStorage.setItem('isFirst', 'false');

  const randomCharacter = getRandomCharacter();
  localStorage.setItem('docentCharacter', randomCharacter);
  await delay(6000);
  isRequreLoading.value = false;
});
</script>

<template>
  <main class="entry-page">
    <video
      autoplay
      muted
      playsinline
      src="https://paju.s3.ap-northeast-2.amazonaws.com/main_loading.MP4"
      class="video"
    />

    <Button v-show="!(isModelLoaded && isAudioLoaded && !isRequreLoading)" class="md" />

    <Button
      v-show="isModelLoaded && isAudioLoaded && !isRequreLoading"
      label="시작하기"
      @click="handleStartClick"
      class="main md"
      labelSize="text-bold"
    />
  </main>
</template>
<style scoped>
.entry-page {
  position: fixed;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  touch-action: none;
}

.video {
  background-color: white;
  width: 144px;
  height: 144px;
}
</style>
