<script setup>
import { defineProps, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import Button from '../../../shared/components/Button.vue';

import { useGameStore } from '../../../app/store/useGameStore';
import DownloadButton from '../../../entities/game/DownloadButton.vue';

function initializeDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('VideoRecordingDB', 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('videos')) {
        db.createObjectStore('videos', { keyPath: 'id', autoIncrement: true });
      }
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      resolve(db);
    };

    request.onerror = (event) => {
      console.error('IndexedDB initialization failed:', event.target.error);
      reject(event.target.error);
    };
  });
}

function getLatestVideoBlob(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['videos'], 'readonly');
    const store = transaction.objectStore('videos');
    const request = store.openCursor(null, 'prev'); // Open cursor in reverse order to get the latest entry

    request.onsuccess = (event) => {
      const cursor = event.target.result;
      if (cursor) {
        resolve(cursor.value.blob);
      } else {
        reject('No videos found in IndexedDB.');
      }
    };

    request.onerror = (event) => {
      console.error('Error retrieving video from IndexedDB:', event.target.error);
      reject(event.target.error);
    };
  });
}

const router = useRouter();

const props = defineProps({
  isKorean: {
    type: Boolean,
    required: true,
  },
});

const videoUrl = ref(null);
const isPlaying = ref(false);
const videoElement = ref(null);
const { addGameToCompleted } = useGameStore();

async function fetchVideoFromDB() {
  try {
    const db = await initializeDB();
    const blob = await getLatestVideoBlob(db);
    const url = URL.createObjectURL(blob);
    videoUrl.value = url;
  } catch (error) {
    console.error('Failed to fetch video from IndexedDB:', error);
  }
}
onMounted(() => {
  fetchVideoFromDB();
});

const handleDownloadClick = () => {
  if (videoUrl.value) {
    const link = document.createElement('a');
    link.href = videoUrl.value;

    const urlParts = videoUrl.value.split('/');
    const filename = urlParts[urlParts.length - 1] || 'video.mp4';
    link.download = filename;

    document.body.appendChild(link);
    link.click();

    URL.revokeObjectURL(videoUrl.value);
  }
};

function restart() {
  router.push({ name: 'PinWheel', params: { id: '1' } });
}

function finish() {
  let contentClearArray = localStorage.getItem('contentClearArray');

  if (contentClearArray) {
    contentClearArray = JSON.parse(contentClearArray);
  } else {
    contentClearArray = [];
  }

  if (contentClearArray.length < 4 && !contentClearArray.includes('pinWheel')) {
    contentClearArray.push('pinWheel');
    localStorage.setItem('contentClearArray', JSON.stringify(contentClearArray));
  }

  addGameToCompleted({ id: 3 });
  router.push({ name: 'MainChat', query: { completeId: 3 } });
}
function playVideo() {
  if (videoElement.value) {
    videoElement.value.play();
  }
}
</script>

<template>
  <div class="overlay">
    <!-- Video Playback Section -->
    <div v-if="videoUrl" class="video-container">
      <video
        autoplay
        muted
        playsinline
        webkit-playsinline
        ref="videoElement"
        :src="videoUrl"
        class="recorded-video"
        @play="isPlaying = true"
        @pause="isPlaying = false"
        @ended="isPlaying = false"
        preload="metadata"
      >
        Your browser does not support the video tag.
      </video>
      <!-- Custom Play Button -->
      <button v-if="!isPlaying" class="play-button" @click="playVideo" aria-label="Play Video">▶️</button>
      <DownloadButton class="download-button" @click="handleDownloadClick" />
    </div>
    <!-- Description Section -->
    <p v-if="isKorean" class="description text-sm">
      바람의 언덕에 바람 한 조각이 추가됐어요.<br />
      동영상이 마음에 들면 완료를 누르세요.
    </p>
    <p v-else class="description text-sm">
      A piece of wind has been added to the hill of wind.<br />
      Press Done if you like the video.
    </p>
    <!-- Buttons -->
    <div class="button-container">
      <Button
        class="white md"
        label-size="text-semi-bold"
        @click="restart"
        :label="props.isKorean ? '다시 시작' : 'Restart'"
      />
      <Button class="main md" label-size="text-semi-bold" @click="finish" :label="props.isKorean ? '완료' : 'Done'" />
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
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 100;
  padding-bottom: 16px;
  box-sizing: border-box;
  border-radius: 24px 24px 0 0;
}

.video-container {
  position: relative;
  width: 70vw;
  max-width: 400px;
  height: auto;
  aspect-ratio: 9 / 16;
}

.recorded-video {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  display: block;
  object-fit: fill;
}

.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(255, 255, 255, 0.7);
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-button:hover {
  background: rgba(255, 255, 255, 0.9);
}

.description {
  text-align: center;
  margin-top: 20px;
}

.button-container {
  position: fixed;
  bottom: 10px;
  display: flex;
  gap: 10px;
}
.download-button {
  position: absolute;
  top: 50%;
  right: -34.5px;
  transform: translateY(-50%);
}

@media (max-width: 400px) {
  .video-container {
    width: 60vw;
  }
}
</style>
