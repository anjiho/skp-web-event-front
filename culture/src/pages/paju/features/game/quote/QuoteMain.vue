<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '../../../shared/components/Button.vue';
import RecordIcon from '../../../shared/icons/game/RecordIcon.vue';
import SwitchIcon from '../../../shared/icons/game/SwitchIcon.vue';
import BackIcon from '../../../shared/icons/BackIcon.vue';

// Vue Router 인스턴스 사용
const router = useRouter();

// 사용할 프레임 이미지 URL 배열
const frameImages = [
  'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/filter.png',
  'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/filter2.png',
  'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/filter3.png',
];

const selectedFrameImage = ref('');

// 사진 촬영 함수
const capturePhoto = async () => {
  try {
    await window.captureImage();

    router.push({
      name: 'Quote',
      params: { id: 4 },
    });
  } catch (error) {
    console.error('사진 촬영 오류:', error);
  }
};

const handlePrevClick = () => {
  router.go(-1);
};

const handleSwitchClick = () => {
  window.switchCamera();
};

onMounted(() => {
  // 프레임 이미지 중  랜덤 이미지 사용
  const randomIndex = Math.floor(Math.random() * frameImages.length);
  selectedFrameImage.value = frameImages[randomIndex];
});
</script>

<template>
  <div>
    <div class="bottom-bar">
      <Button @click="handlePrevClick" :icon="BackIcon" class="back-button button" />
      <Button @click="capturePhoto" :icon="RecordIcon" class="capture-button button" />
      <Button @click="handleSwitchClick" :icon="SwitchIcon" class="switch-button button" />
    </div>
    <div class="frame">
      <!-- 선택된 프레임 이미지 사용 -->
      <img :src="selectedFrameImage" alt="봄" crossorigin="anonymous" />
    </div>
  </div>
</template>

<style scoped>
.photo-capture-main {
  position: fixed;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
}

.frame {
  position: absolute;
  height: calc(90 * var(--vh));
  width: 100%;
}

.frame img {
  width: 100%;
  height: 100%;
}

.bottom-bar {
  position: fixed;
  bottom: 0%;
  width: 100vw;
  height: 10vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(18, 18, 18, 0.5);
}

.capture-button {
  width: 60px;
  height: 60px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: background-color 0.3s ease;
  color: var(--color-white);
}

.switch-button {
  position: absolute;
  width: 38px;
  height: 38px;
  right: 10px;
  background-color: var(--color-dark-40);
  border-radius: 50%;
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
