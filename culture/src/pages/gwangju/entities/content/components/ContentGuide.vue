<script setup>
import * as THREE from 'three';
import { ref, onMounted, watch, onUnmounted, defineProps, defineEmits } from 'vue';
import { useSoundStore } from '../../../app/store/useSoundStore'; // Assuming the store is in this path
import PauseIcon from '../../../shared/icons/PauseIcon.vue';
import Button from '../../../shared/components/Button.vue';
import PlayIcon from '../../../shared/icons/PlayIcon.vue';
import { useRouter } from 'vue-router';

import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../../app/store/useLanguageStore';

const { isKorean } = storeToRefs(useLanguageStore());
const isIOS = ref(navigator.userAgent.includes('iPhone') || navigator.userAgent.includes('iPad'));

const router = useRouter();

const props = defineProps({
  contentTTS: {
    type: String,
    required: true,
  },
  contentScript: {
    type: String,
    required: true,
  },
  contentId: {
    type: Number,
    required: true,
  },
});

const listener = new THREE.AudioListener();
const sound = new THREE.Audio(listener);
const audioLoader = new THREE.AudioLoader();

const soundStore = useSoundStore();

audioLoader.load(props.contentTTS, function (buffer) {
  sound.setBuffer(buffer);
  sound.setVolume(soundStore.isMuted ? 0 : 0.7);
});

const emit = defineEmits(['end-guide']);

const endGuide = () => {
  emit('end-guide');
};

const iframe = document.querySelector('.ar-scene');
const guideContainer = ref(null);

const currentTime = ref('00:00');
const durationTime = ref('00:00');
const progress = ref(0);
const contentParts = ref([]);
const displayedScript = ref('');

const isSoundLoaded = ref(false);
const isPlaying = ref(false);

const formatTime = (timeInSeconds) => {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

let startTime = 0;
let updateInterval = null;
let playbackTime = 0;

function getCurrentPlaybackTime() {
  const elapsed = sound.context.currentTime - startTime;
  const currentPlaybackTime = elapsed * sound.playbackRate;
  return currentPlaybackTime;
}

const updateDisplayedScript = () => {
  if (sound.buffer && contentParts.value.length > 0) {
    playbackTime = getCurrentPlaybackTime();
    const totalDuration = sound.buffer.duration;
    const partDuration = totalDuration / contentParts.value.length;
    const currentPartIndex = Math.min(Math.floor(playbackTime / partDuration), contentParts.value.length - 1);
    displayedScript.value = contentParts.value[currentPartIndex];
  }
};

const updateCurrentTime = () => {
  if (isPlaying.value) {
    const playbackTime = getCurrentPlaybackTime();
    let playbackTimeRounded = Math.round(playbackTime * 10) / 10;
    currentTime.value = formatTime(playbackTimeRounded);
    progress.value = (playbackTime / sound.buffer.duration) * 100;
    updateDisplayedScript();
  }
};

const handleGuideContainer = () => {
  guideContainer.value = document.querySelector('.guide-container');
  guideContainer.value.style.display = 'block';
};

const handlePlayClick = () => {
  if (isPlaying.value) {
    sound.offset = getCurrentPlaybackTime();
    sound.pause();
    isPlaying.value = false;
    if (updateInterval) {
      clearInterval(updateInterval);
      updateInterval = null;
    }
    iframe.contentWindow.postMessage({ action: 'pause' }, '*');
  } else {
    if (!sound.isPlaying && isSoundLoaded.value) {
      startTime = sound.context.currentTime - sound.offset;
      sound.play();
      isPlaying.value = true;
      updateInterval = setInterval(updateCurrentTime, 1000);
      iframe.contentWindow.postMessage({ action: 'play' }, '*');
    } else {
      sound.play();
      durationTime.value = formatTime(sound.buffer.duration);
      isPlaying.value = true;
      isSoundLoaded.value = true;
      startTime = sound.context.currentTime;
      updateInterval = setInterval(updateCurrentTime, 1000);
      iframe.contentWindow.postMessage({ action: 'play' }, '*');
    }
  }
};

defineExpose({
  handlePlayClick,
  handleGuideContainer,
  sound,
});

sound.onEnded = () => {
  iframe.contentWindow.postMessage({ action: 'stop' }, '*');
  isPlaying.value = false;
  playbackTime = 0;
  progress.value = 0;
  currentTime.value = '00:00';
  displayedScript.value = contentParts.value[0];
  sound.stop();
  sound.offset = 0;
  guideContainer.value.style.display = 'none';
  endGuide();
  if (updateInterval) {
    clearInterval(updateInterval);
    updateInterval = null;
  }
};

const handleProgressBarClick = (event) => {
  const progressBar = event.target;
  const rect = progressBar.getBoundingClientRect();
  const clickPositionX = event.clientX - rect.left;
  const clickPercentage = clickPositionX / rect.width;

  if (sound.buffer) {
    const newPlaybackTime = sound.buffer.duration * clickPercentage;
    sound.offset = newPlaybackTime;
    startTime = sound.context.currentTime - sound.offset;

    currentTime.value = formatTime(newPlaybackTime);
    iframe.contentWindow.postMessage({ action: 'setTime', time: newPlaybackTime }, '*');

    progress.value = (newPlaybackTime / sound.buffer.duration) * 100;

    if (isPlaying.value) {
      sound.stop();
      sound.play();
    }
  }
};

const handleVisibilityChange = () => {
  if (document.hidden) {
    try {
      router.push({
        name: 'Home',
        query: { contentId: props.contentId },
      });
      setTimeout(() => {
        window.location.reload();
      }, 100);
    } catch (e) {
      alert(e);
    }
  }
};

onMounted(() => {
  const script = props.contentScript;
  contentParts.value = [];

  if (isKorean.value) {
    let part = '';
    for (let i = 0; i < script.length; i++) {
      part += script[i];
      if (part.length >= 62 && (script[i + 1] === ' ' || script[i + 1] === undefined)) {
        contentParts.value.push(part.trim());
        part = '';
      }
    }
    if (part.length > 0) {
      contentParts.value.push(part.trim());
    }
  } else {
    let part = '';
    for (let i = 0; i < script.length; i++) {
      part += script[i];
      if (part.length >= 95 && (script[i + 1] === ' ' || script[i + 1] === undefined)) {
        contentParts.value.push(part.trim());
        part = '';
      }
    }
    if (part.length > 0) {
      contentParts.value.push(part.trim());
    }
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);
});

onUnmounted(() => {
  document.removeEventListener('visibilitychange', handleVisibilityChange);

  if (updateInterval) {
    clearInterval(updateInterval);
  }
  isPlaying.value = false;
  isSoundLoaded.value = false;

  sound.stop();
  sound.setBuffer(null);
});

watch(
  () => soundStore.isMuted,
  (newValue) => {
    sound.setVolume(newValue ? 0 : 0.7);
  }
);
</script>

<template>
  <footer class="guide-container">
    <div class="audio-bar-container" @click="handleProgressBarClick">
      <article class="audio-bar" :style="{ width: progress + '%' }"></article>
      <article class="audio-bar2" :style="{ width: '100' + '%' }"></article>
    </div>
    <article class="audio-time-container body-12px">
      <p class="audio-current-time">{{ currentTime }}</p>
      <p class="audio-complate-time">{{ durationTime }}</p>
    </article>
    <section class="guide-section">
      <article class="guide-section-text-container">
        <p v-show="isIOS && !isPlaying && isKorean" class="guide guide-ios">재생 버튼을 눌러주세요.</p>
        <p v-show="isIOS && !isPlaying && !isKorean" class="guide guide-ios">Press the play button.</p>
        <p class="guide">{{ displayedScript }}</p>
      </article>
      <Button
        @click="handlePlayClick"
        class="button pause-button"
        :icon="isPlaying ? PauseIcon : PlayIcon"
        :icon-size="'icon-lg'"
      />
    </section>
  </footer>
</template>

<style scoped>
.guide-container {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: white;
  color: black;
  display: none;
  z-index: 999;
}

.audio-bar {
  position: absolute;
  top: 0;
  left: 0;
  height: 12px;
  background-color: var(--color-black);
  transition: width 0.1s linear;
  pointer-events: none;
  z-index: 2;
  border-radius: 0 8px 8px 0;
}

.audio-bar2 {
  position: absolute;
  top: 0;
  left: 0;
  height: 12px;
  background: rgba(16, 24, 31, 0.1);
  transition: width 0.1s linear;
  z-index: 1;
}

.audio-bar::after {
  content: '';
  width: 6px;
  height: 6px;
  background-color: white;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  right: 2px;
  transform: translateY(-50%);
}

.audio-time-container {
  width: 100%;
  height: 27px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 8px 6px 8px;
}

.guide-section {
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 19px 21px 16px 16px;
}

.guide-section-text-container {
  display: flex;
  flex-direction: column;
  max-height: 5em;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  white-space: normal;
  width: 90%;
  margin-bottom: 15px;
}

.guide {
  width: 100%;
}

.guide2 {
  width: 100%;
  font-size: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.pause-button {
  width: 40px;
  height: 40px;
}

.audio-bar-container {
  position: relative;
  height: 12px;
}

.guide-ios {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
