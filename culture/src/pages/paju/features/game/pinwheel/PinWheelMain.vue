<script setup>
import { useRouter } from 'vue-router';
import { ref, onBeforeUnmount, defineEmits } from 'vue';
import SwitchIcon from '../../../shared/icons/game/SwitchIcon.vue';
import BackIcon from '../../../shared/icons/BackIcon.vue';
import Button from '../../../shared/components/Button.vue';
import RecordIcon from '../../../shared/icons/game/RecordIcon.vue';
import StopIcon from '../../../shared/icons/game/StopIcon.vue';

const emit = defineEmits(['disposeSticker']);

const router = useRouter();
const isRecording = ref(false);
const progress = ref(0);
const maxDuration = 15;
let timerInterval = null;
let mediaRecorder = null;

const startRecording = async () => {
  window.startRecording();
  try {
    let elapsed = 0;
    progress.value = 0;
    timerInterval = setInterval(() => {
      elapsed += 1;
      progress.value = (elapsed / maxDuration) * 100;
      if (elapsed >= maxDuration) {
        stopRecording();
      }
    }, 1000);
  } catch (error) {
    console.error('녹화 시작 오류:', error);
  }
};

const stopRecording = () => {
  window.stopRecording();
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  progress.value = 0;

  setTimeout(() => {
    router.push({
      name: 'PinWheel',
      params: { id: 4 },
    });
  }, 1000);
};

const toggleRecording = () => {
  isRecording.value = !isRecording.value;
  if (isRecording.value) {
    startRecording();
  } else {
    stopRecording();
  }
};
const handlePrevClick = () => {
  router.go(-1);
};
const handleSwitchClick = () => {
  window.switchCamera();
};
// 컴포넌트가 언마운트되기 전에 타이머 정리
onBeforeUnmount(() => {
  emit('disposeSticker');
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
});
</script>

<template>
  <div class="bottom-bar">
    <Button v-show="!isRecording" @click="handlePrevClick" :icon="BackIcon" class="back-button button" />
    <div v-if="isRecording" class="progress-gauge">
      <div class="progress-fill" :style="{ width: progress + '%' }"></div>
    </div>
    <Button @click="toggleRecording" :icon="isRecording ? StopIcon : RecordIcon" class="record-button button" />
    <Button v-show="!isRecording" @click="handleSwitchClick" :icon="SwitchIcon" class="switch-button button" />
  </div>
</template>

<style scoped>
.record-button {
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
  color: #ff0000;
}

.record-button-default {
  color: var(--color-white);
}

.record-button-active {
  color: var(--color-dark-40);
}

.progress-gauge {
  position: absolute;
  top: -12px;
  left: 0;
  height: 12px;
  width: 100%;
  background-color: rgba(18, 18, 18, 0.5);
  z-index: 2;
}

.progress-fill {
  height: 100%;
  background-color: #ffffff;
  transition: width 1s linear;
}

.bottom-bar {
  position: fixed;
  bottom: -2px;
  width: 100vw;
  height: 12vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(18, 18, 18, 0.5);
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
