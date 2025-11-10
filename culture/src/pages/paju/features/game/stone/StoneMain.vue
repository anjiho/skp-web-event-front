<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { calculateFilterPosition } from '../../../shared/lib/face-tracking/calculateFilterPosition';
import { loadDetectionModel } from '../../../shared/lib/face-tracking/loadDetectionModel';
import MainLoading from '../../../shared/components/MainLoading.vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '../../../app/store/useGameStore';
import { useRouter } from 'vue-router';
import GameLoading from '../GameLoading.vue';
import Button from '../../../shared/components/Button.vue';
import { useLanguageStore } from '../../../app/store/useLanguageStore';

const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const { isKorean } = useLanguageStore();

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
const lerp = (start, end, t) => {
  return start * (1 - t) + end * t;
};

let endTimer = null;
let intervalId = null;
const controller = new AbortController();

const VIDEO_SIZE = {
  width: 300,
  height: 300,
};
const CDN = 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME';
const STONE_MAIN = `${CDN}/STONE_MAIN.webp`;
const STONE_SUB_1 = `${CDN}/STONE_SUB_1.webp`;
const STONE_SUB_2 = `${CDN}/STONE_SUB_2.webp`;
const STONE_SUB_3 = `${CDN}/STONE_SUB_3.webp`;
const STONE_SUB_4 = `${CDN}/STONE_SUB_4.webp`;
const INIT_STONE_SIZE = 100;
const SIZE_REDUCTION = 15;
const MAX_STONE = 5;
const OVER_LAP = 40;

const STONE_BACKGROUND_TOP = 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/STONE_BACKGROUND_TOP.webp';
const STONE_BACKGROUND_BOTTOM = 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/STONE_BACKGROUND_BOTTOM.webp';
const STONE_IMAGE_LIST = [STONE_SUB_1, STONE_SUB_2, STONE_SUB_3, STONE_SUB_4];

const startVideo = (videoElement) => {
  navigator.mediaDevices
    .getUserMedia({
      video: {
        width: VIDEO_SIZE.width,
        height: VIDEO_SIZE.height,
        facingMode: 'user',
      },
    })
    .then((stream) => {
      videoElement.srcObject = stream;
      if (isIos) {
        isCamare.value = true;
        isMessage.value = true;
      }
    })
    .catch((error) => {
      console.error('권한 없음', error);
    });
};

const loadMainImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = reject;
  });
};

const router = useRouter();

const videoRef = ref(null);
const canvasRef = ref(null);

// IOS일 경우에만 사용할 상태입니다.
const isCamare = ref(false);
const isTracking = ref(false);
const isTrackingLoading = ref(false);
const isGameStart = ref(false);
const isMessage = ref(false);

const isLoading = ref(true);
const isGameLoading = ref(false);
const isInit = ref(false);
const isGameOver = ref(false);

const filterPositionRef = ref(null);
const stoneListRef = ref([]);
const stoneStackListRef = ref([]);

const { stoneCount, stoneScore } = storeToRefs(useGameStore());

let lastStone = null;

const addStone = () => {
  if (stoneCount.value === MAX_STONE) {
    isGameOver.value = true;
    return;
  }

  const size = Math.max(INIT_STONE_SIZE - stoneStackListRef.value.length * SIZE_REDUCTION, 32);

  const stone = {
    img: STONE_IMAGE_LIST[Math.floor(Math.random() * STONE_IMAGE_LIST.length)],
    left: Math.random() * VIDEO_SIZE.width,
    top: 0,
    size,
    speed: 4,
    fixed: false,
  };
  stoneListRef.value.push(stone);
  stoneCount.value++;
};

const endStoneGame = () => {
  router.push({
    name: 'Stone',
    params: {
      id: 3,
    },
  });
};
const updateStones = () => {
  const filterPosition = filterPositionRef.value || {};
  const filterTop = filterPosition.y || 0;
  const xLeft = filterPosition.xLeft || 0;
  const xRight = filterPosition.xRight || 0;
  const filterLeft = (xLeft + xRight) / 2 - 32;

  const clientHeight = document.body.clientHeight;

  const stoneList = stoneListRef.value;
  const stoneStackList = stoneStackListRef.value;

  // 총 높이를 캐싱하여 반복적인 계산 감소
  let totalHeight = stoneStackList.reduce((acc, curr) => acc + curr.size - OVER_LAP, 0);

  // 배열을 역순으로 순회하여 splice로 인한 인덱스 오류 방지
  for (let i = stoneList.length - 1; i >= 0; i--) {
    const stone = stoneList[i];

    const isFixed = stone.fixed;
    const isOut = stone.top > clientHeight;

    if (isOut) {
      stoneList.splice(i, 1);
      continue;
    }

    if (!isFixed) {
      // 돌의 속성들을 캐싱하여 프로퍼티 접근 감소
      stone.top += stone.speed;

      const baseTop = lastStone ? lastStone.top - OVER_LAP : filterTop;
      const baseLeft = lastStone ? lastStone.left : filterLeft;

      const stoneCenterX = stone.left + stone.size / 2;
      const stoneBottom = stone.top + stone.size - 40;

      const isHit =
        stoneBottom >= baseTop &&
        stone.top <= baseTop + 20 &&
        stoneCenterX >= baseLeft - 50 &&
        stoneCenterX <= baseLeft + 100;

      if (isHit) {
        stone.fixed = true;
        stoneScore.value++;

        // 새로운 돌이 고정되었으므로 총 높이 업데이트
        totalHeight += stone.size - OVER_LAP;

        const targetTop = (lastStone ? lastStone.top : filterTop) - totalHeight - OVER_LAP;
        const targetLeft = baseLeft;

        const distanceToTarget = Math.hypot(stone.top - targetTop, stone.left - targetLeft);

        if (distanceToTarget < 1) {
          stone.top = targetTop;
          stone.left = targetLeft;
        } else {
          // lerp 함수를 사용하여 부드럽게 이동
          stone.top = lerp(stone.top, targetTop, 0.2);
          stone.left = lerp(stone.left, targetLeft, 0.2);
        }

        stoneStackList.push(stone);
        lastStone = stone;
      }
    }
  }

  requestAnimationFrame(updateStones);
};

const trackAndRenderFaceOverlay = (() => {
  let lastTime = 0;
  const fpsInterval = 1000 / 30; // 30 FPS로 제한

  return async function (model, image, ctx) {
    const now = performance.now();
    const elapsed = now - lastTime;

    if (elapsed > fpsInterval) {
      lastTime = now - (elapsed % fpsInterval);

      const video = videoRef.value;
      const canvas = canvasRef.value;

      if (!video || !canvas) return;

      const faces = await model.estimateFaces(video);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (faces[0]) {
        const keypoints = faces[0].keypoints;
        const filterPosition = calculateFilterPosition(keypoints);

        // 캔버스 경계 내로 위치 조정
        filterPosition.x = Math.max(
          0,
          Math.min(canvas.width - filterPosition.width, canvas.width - filterPosition.x - filterPosition.width)
        );
        filterPosition.y = Math.max(
          0,
          Math.min(canvas.height - filterPosition.height, canvas.height - filterPosition.y - filterPosition.height)
        );

        filterPosition.width = Math.min(filterPosition.width, canvas.width - filterPosition.x);
        filterPosition.height = Math.min(filterPosition.height, canvas.height - filterPosition.y);

        const centerX = filterPosition.x + filterPosition.width / 2;
        const centerY = filterPosition.y + filterPosition.height / 2;
        const radiusX = filterPosition.width / 2;
        const radiusY = filterPosition.height / 1.5;

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(image, filterPosition.x, filterPosition.y, filterPosition.width, filterPosition.height);
        ctx.restore();

        const canvasRect = canvas.getBoundingClientRect();
        const offsetY = document.body.clientHeight - canvasRect.height;

        filterPosition.y += offsetY - 10;
        filterPosition.xLeft = filterPosition.x + document.body.clientWidth / 20;
        filterPosition.xRight = filterPosition.xLeft + filterPosition.width + 60;

        filterPositionRef.value = filterPosition;

        // 캐싱을 통한 성능 개선
        const fixedStones = stoneListRef.value.filter((stone) => stone.fixed);
        const barTop = filterPositionRef.value?.y || 0;

        fixedStones.forEach((stone, index) => {
          if (!stone.relativeLeft) {
            stone.relativeLeft = stone.left - filterPosition.x;
          }
          stone.left = filterPosition.x + stone.relativeLeft;

          const stackedHeight = fixedStones.slice(0, index).reduce((acc, curr) => acc + curr.size - OVER_LAP, 0);
          stone.top = barTop - stackedHeight - OVER_LAP;
        });
      }
    }

    requestAnimationFrame(() => trackAndRenderFaceOverlay(model, image, ctx));
  };
})();

const gameStart = () => {
  intervalId = setInterval(() => {
    if (!isGameOver.value) {
      addStone();
    } else {
      clearInterval(intervalId);
    }
  }, 2000);
};

const getTracking = async () => {
  try {
    isMessage.value = false;
    isTracking.value = true;
    isTrackingLoading.value = true;
    videoRef.value.play();

    const [image, model] = await Promise.all([loadMainImage(STONE_MAIN), loadDetectionModel()]);

    const canvasContext = canvasRef.value.getContext('2d');
    if (!model) {
      alert('얼굴 인식에 실패하였습니다. 다시 시도해주세요.');
      throw new Error('모델 추적 실패');
    }
    isTrackingLoading.value = false;
    isGameStart.value = true;
    requestAnimationFrame(() => trackAndRenderFaceOverlay(model, image, canvasContext));

    updateStones();

    const startGame = async () => {
      setTimeout(async () => {
        isLoading.value = false;
        isGameLoading.value = true;

        await delay(4000, controller.signal);

        isGameLoading.value = false;

        await delay(500, controller.signal);
        gameStart();
      }, 2000);
    };

    startGame();
  } catch (error) {
    console.error('카메라 트랙킹 실패', error);
    isLoading.value = false;
    alert('게임 로딩 중 오류가 발생했습니다. 다시 시도해 주세요.');
  }
};

const clearGame = () => {
  clearTimeout(endTimer);
  clearInterval(intervalId);
  stoneListRef.value = [];
  stoneStackListRef.value = [];
  isLoading.value = true;
  isInit.value = false;
  lastStone = null;
  stoneCount.value = 0;
  const videoElement = videoRef.value;

  if (videoElement && videoElement.srcObject) {
    const stream = videoElement.srcObject;
    stream.getTracks().forEach((track) => track.stop());
    videoElement.srcObject = null;
  }
};

onMounted(async () => {
  stoneScore.value = 0;
  stoneCount.value = 0;
  if (isInit.value) return;
  isInit.value = true;

  await nextTick();
  if (!isIos) {
    isCamare.value = true;
    isTracking.value = true;
    isGameStart.value = true;
    isMessage.value = false;
  }

  startVideo(videoRef.value);

  if (!isIos) {
    await getTracking();
  }
});

onBeforeUnmount(clearGame);

watch(isGameOver, (newValue) => {
  if (newValue) {
    endTimer = setTimeout(() => {
      endStoneGame();
    }, 1000);
  }
});
</script>

<template>
  <main class="stone-page">
    <MainLoading v-if="!isCamare" />

    <GameLoading v-if="isGameLoading" />

    <div v-if="isTrackingLoading" class="loading-dots fade-in">
      <span></span>
      <span></span>
      <span></span>
    </div>

    <img class="top-image" :src="STONE_BACKGROUND_TOP" alt="" />
    <img class="bottom-image" :src="STONE_BACKGROUND_BOTTOM" alt="" />
    <div class="stone-container">
      <img
        class="stone"
        v-for="stone of stoneListRef"
        :key="stone.top"
        :src="stone.img"
        :style="{
          top: `${stone.top - 30}px`,
          left: `${stone.left - 20}px`,
          width: `${stone.size}px`,
          height: `${stone.size}px`,
        }"
        alt="stone-image"
      />
    </div>
    <section class="web-cam-container">
      <video
        autoplay
        muted
        playsinline
        v-show="false"
        ref="videoRef"
        id="video"
        :width="VIDEO_SIZE.width"
        :height="VIDEO_SIZE.height"
      />
      <canvas class="cam-canvas" ref="canvasRef" :width="VIDEO_SIZE.width" :height="VIDEO_SIZE.height" />
    </section>

    <div
      v-if="!isGameStart"
      class="message-container"
      :class="isMessage ? 'message-container-active' : 'message-container-prev'"
    >
      <p class="message text-xs text-semi-bold">
        {{
          isKorean ? '지금부터 얼굴을 움직여 떨어지는 돌을 받아주세요!' : 'Move your face to catch the falling stones!'
        }}
      </p>
      <Button @click="getTracking" label="시작" label-size="text-xs text-semi-bold" class="start-button main" />
    </div>
  </main>
</template>

<style scoped>
.stone-page {
  width: 100vw;
  height: 100vh;
  background-color: #a9faf3;
}

.web-cam-container {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 20vh;
}

.cam-canvas {
  width: 100%;
  height: 100%;
}

.stone {
  position: fixed;
  z-index: 999;
  will-change: transform;
}

.bar {
  height: 10px;
  background-color: black;
  z-index: 999;
}

.top-image {
  width: 100vw;
  position: fixed;
  top: 56px;
  left: 0;
}

.bottom-image {
  width: 100vw;
  position: fixed;
  bottom: 0;
  left: 0;
}
.start-button {
  padding: 5px 15px;
  border-radius: 24px;
  z-index: 999;
}
.message-container-prev {
  transform: translate(-50%, 500%);
}

.message-container-active {
  transform: translate(-50%, -50%);
}

.message-container {
  position: fixed;
  top: 90%;
  left: 50%;
  padding: 10px;
  width: 90vw;
  width: max-content;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background-color: var(--color-white);
  border-radius: 32px;
  transition: all 1s;
  z-index: 999;
}
.loading-dots {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  opacity: 1;
  animation: fade-in 1s forwards;
}

.loading-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--color-primary-400);
  animation: fade 1.5s infinite;
}

.loading-dots span:nth-child(1) {
  animation-delay: 0s;
}

.loading-dots span:nth-child(2) {
  animation-delay: 0.3s;
}

.loading-dots span:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes fade {
  0%,
  100% {
    background-color: var(--color-primary-900);
    opacity: 1;
    transform: scale(1.2);
  }
  50% {
    background-color: var(--color-primary-400);
    opacity: 0.5;
    transform: scale(0.8);
  }
}
</style>
