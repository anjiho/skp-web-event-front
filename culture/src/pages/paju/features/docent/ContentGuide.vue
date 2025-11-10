<script setup>
import { ref, onMounted, watch, onUnmounted, defineProps, defineEmits } from 'vue';
import { useSoundStore } from '../../app/store/useSoundStore'; // Assuming the store is in this path
import PauseIcon from '../../shared/icons/PauseIcon.vue';
import Button from '../../shared/components/Button.vue';
import PlayIcon from '../../shared/icons/PlayIcon.vue';
import { useRouter } from 'vue-router';

import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';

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

const soundStore = useSoundStore();

const sound = new Audio(props.contentTTS);
sound.volume = 0.7;
sound.preload = 'auto';
if (soundStore.isMuted) {
  sound.muted = true;
}

const isSoundLoaded = ref(false);
const isPlaying = ref(false);

sound.addEventListener('loadedmetadata', () => {
  durationTime.value = formatTime(sound.duration);
  isSoundLoaded.value = true;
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

const formatTime = (timeInSeconds) => {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

let updateInterval = null;

const updateDisplayedScript = () => {
  if (sound.duration && contentParts.value.length > 0) {
    const playbackTime = sound.currentTime;
    const totalDuration = sound.duration;
    const partDuration = totalDuration / contentParts.value.length;
    const currentPartIndex = Math.min(Math.floor(playbackTime / partDuration), contentParts.value.length - 1);
    displayedScript.value = contentParts.value[currentPartIndex];
  }
};

const updateCurrentTime = () => {
  if (isPlaying.value) {
    const playbackTime = sound.currentTime;
    let playbackTimeRounded = Math.round(playbackTime * 10) / 10;
    currentTime.value = formatTime(playbackTimeRounded);
    progress.value = (playbackTime / sound.duration) * 100;
    updateDisplayedScript();
  }
};

const handleGuideContainer = () => {
  guideContainer.value = document.querySelector('.guide-container');
  guideContainer.value.style.display = 'block';
};

const handlePlayClick = () => {
  if (isPlaying.value) {
    sound.pause();
    isPlaying.value = false;
    if (updateInterval) {
      clearInterval(updateInterval);
      updateInterval = null;
    }
    iframe.contentWindow.postMessage({ action: 'pause' }, '*');
  } else {
    if (isSoundLoaded.value) {
      sound.play();
      isPlaying.value = true;
      updateInterval = setInterval(updateCurrentTime, 1000);
      iframe.contentWindow.postMessage({ action: 'play' }, '*');
    } else {
      sound.addEventListener('canplay', () => {
        sound.play();
        isPlaying.value = true;
        updateInterval = setInterval(updateCurrentTime, 1000);
        iframe.contentWindow.postMessage({ action: 'play' }, '*');
      });
    }
  }
};

defineExpose({
  handlePlayClick,
  handleGuideContainer,
  sound,
});

sound.onended = () => {
  iframe.contentWindow.postMessage({ action: 'stop' }, '*');
  isPlaying.value = false;
  progress.value = 0;
  currentTime.value = '00:00';
  displayedScript.value = contentParts.value[0];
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

  if (sound.duration) {
    const newPlaybackTime = sound.duration * clickPercentage;
    sound.currentTime = newPlaybackTime;

    currentTime.value = formatTime(newPlaybackTime);
    iframe.contentWindow.postMessage({ action: 'setTime', time: newPlaybackTime }, '*');

    progress.value = (newPlaybackTime / sound.duration) * 100;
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

watch(
  () => soundStore.isMuted,
  (newValue) => {
    sound.muted = newValue;
  }
);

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

  sound.pause();
  sound.src = '';
});
</script>

<template>
  <footer class="guide-container">
    <article class="audio-bar-container" @click="handleProgressBarClick">
      <div class="audio-bar" :style="{ width: progress + '%' }" />
      <div class="audio-bar2" :style="{ width: '100' + '%' }" />
    </article>
    <article class="audio-time-container text-xs">
      <p class="audio-current-time">{{ currentTime }}</p>
      <p class="audio-complate-time">{{ durationTime }}</p>
    </article>
    <article class="guide-section">
      <div class="guide-section-text-container">
        <Transition name="slide-docent" appear>
          <p :key="displayedScript" v-if="!(isIOS && !isPlaying)" class="guide text-sm">
            {{ displayedScript }}
          </p>
          <p class="advice-guide text-sm" v-else>{{ '재생 버튼을 눌러주세요.' }}</p>
        </Transition>
      </div>
      <Button
        @click="handlePlayClick"
        class="button"
        :class="isIOS && !isPlaying ? 'play-button' : 'pause-button'"
        :icon="isIOS && !isPlaying ? PlayIcon : PauseIcon"
        :icon-size="'icon-lg'"
      />
    </article>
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
  background-color: var(--color-white);
  display: none;
  z-index: 999;
}

.audio-bar {
  position: absolute;
  top: 0;
  left: 0;
  height: 6px;
  background-color: var(--color-primary-400);
  transition: width 0.1s linear;
  pointer-events: none;
  z-index: 2;
  border-radius: 0 8px 8px 0;
}

.audio-bar2 {
  position: absolute;
  top: 0;
  left: 0;
  height: 6px;
  background-color: var(--color-light-10);
  transition: width 0.1s linear;
  z-index: 1;
}

.audio-bar::after {
  position: absolute;
  top: 50%;
  right: -0.5px;
  width: 4px;
  height: 4px;
  content: '';
  background-color: var(--color-black);
  border-radius: 50%;
  transform: translateY(-50%);
}

.audio-time-container {
  padding: 0 8px 3px 8px;
  width: 100%;
  height: 27px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.guide-section {
  padding: 0 21px 0 16px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.guide-section-text-container {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  white-space: normal;
  width: 85%;
  min-height: 66px;
  margin-bottom: 15px;
}

.guide {
  width: 100%;
  white-space: normal;
}

.button {
  position: absolute;
  top: 60%;
  left: 90%;
}

.play-button {
  transform: translate(-50%, -50%);
  color: var(--color-primary-500);
  animation: play-pulse 1s infinite;
}

.pause-button {
  transform: translate(-50%, -50%);
  color: var(--color-primary-500);
  width: 40px;
  height: 40px;
}

.audio-bar-container {
  position: relative;
  height: 12px;
}

.guide-ios {
  display: flex;
  justify-content: center;
  align-items: center;
}
.advice-guide {
  position: absolute;
  top: 35%;
  left: 3%;
}
</style>
