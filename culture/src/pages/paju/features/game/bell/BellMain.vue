<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import GameLoading from '../GameLoading.vue';
import MainBell from '../../../shared/icons/game/bell/MainBell.vue';
import TargetBell from '../../../shared/icons/game/bell/TargetBell.vue';
import Button from '../../../shared/components/Button.vue';

const isKorean = storeToRefs(useLanguageStore());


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

let collisionInterval = null;
let loadingTimer = null;
let startTimer = null;
let bellTimerList = [];
let effectTimerList = [];
const COMBO_SRC = 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/COMBO.webp';
const MISS_SRC = 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/MISS.webp';
const BELL_EFFECT = 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/BELL_EFFECT.gif';

const BPM = 120;
const BEAT_INTERVAL = (60 / BPM) * 1000;
const TOTAL_BELLS = 48;
const EFFECT_DELAY = 500;
const bellPattern = [7, 5, 7, 5, 7, 5, 7, 5];
const targetBellText =
  '평화종이땡땡땡어서모이자평화로운하루가기다려진다평화종이땡땡땡어서모이자평화롭게오늘도잘지내보자';

let beatCount = 0;
let maxBeats = TOTAL_BELLS;

const controller = new AbortController();

const router = useRouter();

const tiltX = ref(0);
const MAX_TILT = 30;
const needPermission = ref(false);
const showStartButton = ref(false);
const score = ref(0);
const collisionEffect = ref(false);
const mainBellContainer = ref(null);
const targetBellRefs = ref({});
const comboStatus = ref('COMBO');

const bells = ref([]);
const bellEffectList = ref([]);
const audio = ref(null);
const isPlaying = ref(false);
const isLoading = ref(false);
const isComboStatus = ref(false);
const isMessage = ref(false);

const handleOrientation = (event) => {
  let gamma = event.gamma;

  if (gamma > MAX_TILT) gamma = MAX_TILT;
  if (gamma < -MAX_TILT) gamma = -MAX_TILT;

  tiltX.value = gamma;
};

const requestPermission = async () => {
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const response = await DeviceOrientationEvent.requestPermission();
      if (response === 'granted') {
        window.addEventListener('deviceorientation', handleOrientation);
        needPermission.value = false;
        showStartButton.value = true;
      } else {
        console.warn('DeviceOrientation permission denied.');
      }
    } catch (error) {
      console.error('Error requesting DeviceOrientation permission:', error);
    }
  }

};

const addTargetBellRef = (el, id) => {
  if (el) {
    targetBellRefs.value[id] = el;
  } else {
    delete targetBellRefs.value[id];
  }
};

const bellStyle = computed(() => {
  const maxShift = 150;
  const shiftPercent = (tiltX.value / MAX_TILT) * maxShift;

  return {
    transform: `translateX(${shiftPercent}%)`,
    transition: 'transform 0.1s ease-out',
    transformOrigin: 'center bottom',
  };
});

let patternIndex = 0;

const scheduleBellGroup = () => {
  if (beatCount >= maxBeats) return; // 최대 비트 수를 초과하면 종료

  const bellsToDrop = bellPattern[patternIndex % bellPattern.length];
  let bellsDropped = 0;

  const dropBellInterval = setInterval(() => {
    if (beatCount >= maxBeats) {
      clearInterval(dropBellInterval);
      return;
    }

    addBell();
    bellsDropped++;
    if (bellsDropped >= bellsToDrop) {
      clearInterval(dropBellInterval);

      const nextGroupDelay = patternIndex % 2 === 0 ? 800 : 1150;
      setTimeout(() => {
        patternIndex++;
        scheduleBellGroup();
      }, nextGroupDelay);
    }
  }, BEAT_INTERVAL);
};

const addBell = () => {
  if (beatCount >= maxBeats) return;

  const id = Date.now() + Math.random();
  const xPosition = Math.floor(Math.random() * 80);

  const newBell = {
    id,
    style: {
      position: 'absolute',
      top: '10vh',
      left: `${xPosition}%`,
    },
    class: 'falling-bell',
    text: targetBellText[beatCount % targetBellText.length],
  };

  bells.value.push(newBell);
  beatCount++;

  const bellTimer = setTimeout(() => {
    const bellExists = bells.value.some((bell) => bell.id === id);
    if (bellExists) {
      comboStatus.value = 'MISS';
    }
    bells.value = bells.value.filter((bell) => bell.id !== id);
    checkIfAllBellsReachedBottom();
  }, 2000);
  bellTimerList.push(bellTimer);
};

const startSong = () => {
  if (audio.value) {
    setTimeout(() => {
      audio.value.play();
    }, 2000);

    isPlaying.value = true;

    beatCount = 0;
    patternIndex = 0;
    scheduleBellGroup();

    audio.value.onended = () => {
      isPlaying.value = false;
      bells.value = [];
      beatCount = 0;
    };
  }
};

const getIntersection = (rect1, rect2) => {
  const x_overlap = Math.max(0, Math.min(rect1.right, rect2.right) - Math.max(rect1.left, rect2.left));
  const y_overlap = Math.max(0, Math.min(rect1.bottom, rect2.bottom) - Math.max(rect1.top, rect2.top));
  if (x_overlap > 0 && y_overlap > 0) {
    return {
      width: x_overlap,
      height: y_overlap,
    };
  }
  return null;
};

const triggerCollisionEffect = () => {
  collisionEffect.value = true;
  setTimeout(() => {
    comboStatus.value = 'COMBO';
    collisionEffect.value = false;
  }, 300);
};

const addBellEffect = (bellId, rect) => {
  collisionEffect.value = true;

  const effectStyle = {
    position: 'fixed',
    top: `${rect.top + window.scrollY}px`,
    left: `calc(${rect.left + window.scrollX}px - 7px)`,
    width: `88px`,
    height: `96px`,
    zIndex: 102,
  };

  const effect = {
    id: `effect-${bellId}`,
    style: effectStyle,
    image: BELL_EFFECT,
  };
  bellEffectList.value.push(effect);

  const effectTimer = setTimeout(() => {
    bellEffectList.value.shift();
  }, EFFECT_DELAY);

  effectTimerList.push(effectTimer);
};

const checkCollisions = () => {
  if (!mainBellContainer.value) return;

  const mainRect = mainBellContainer.value.getBoundingClientRect();

  for (const bellId in targetBellRefs.value) {
    const targetEl = targetBellRefs.value[bellId];
    if (!targetEl) continue;

    const targetRect = targetEl.getBoundingClientRect();

    const intersection = getIntersection(mainRect, targetRect);
    if (intersection) {
      const areaIntersection = intersection.width * intersection.height;
      const areaMain = mainRect.width * mainRect.height;
      const areaTarget = targetRect.width * targetRect.height;
      const minArea = Math.min(areaMain, areaTarget);

      if (minArea > 0 && areaIntersection / minArea >= 0.1) {
        score.value += 1;

        triggerCollisionEffect();
        addBellEffect(bellId, targetRect);

        bells.value = bells.value.filter((bell) => bell.id !== Number(bellId));
        delete targetBellRefs.value[bellId];
      }
    }
  }
};

const checkIfAllBellsReachedBottom = () => {
  if (bells.value.length === 0 && beatCount >= maxBeats) {
    router.push({ name: 'Bell', params: { id: '3' }, query: { score: score.value } });
    score.value = 0;
  }
};

const cleanup = () => {
  isLoading.value = true;
  score.value = 0;
  comboStatus.value = 'COMBO';

  clearTimeout(loadingTimer);
  clearTimeout(startTimer);
  bellTimerList.forEach((timer) => clearTimeout(timer));
  effectTimerList.forEach((timer) => clearTimeout(timer));
  controller.abort();
};

const gameStart = async () => {
  showStartButton.value = false;
  try {
    isLoading.value = true;
    await delay(4000, controller.signal);
    isLoading.value = false;

    await delay(500, controller.signal);
    startSong();

    await delay(2000, controller.signal);
    isComboStatus.value = true;
  } catch (error) {
    console.error(error.message);
  }
};

const mount = () => {
  if (needPermission.value === true) {
    console.log('권한이 필요합니다.');
  } else {
    gameStart();
  }
};

onMounted(() => {
  isMessage.value = true;
  if (audio.value) {
    audio.value.load();
  }
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    // iOS 13+ devices require permission
    needPermission.value = true;
  } else if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', handleOrientation);
  } else {
    console.warn('DeviceOrientationEvent is not supported on this device/browser.');
  }

  collisionInterval = setInterval(checkCollisions, 100); // Check every 100ms

  mount();
});

onBeforeUnmount(() => {
  window.removeEventListener('deviceorientation', handleOrientation);
  if (collisionInterval) {
    clearInterval(collisionInterval);
  }
  cleanup();
});
</script>

<template>
  <div class="overlay">
    <!-- Score Display -->

    <GameLoading v-if="isLoading" />

    <div class="score">
      <span class="bold-28px score-text fix-stroke">{{ score }}</span>
    </div>

    <div v-show="isComboStatus" class="combo-status">
      <img :class="comboStatus === 'COMBO' ? 'combo-animation' : 'miss-animation'"
        :src="comboStatus === 'COMBO' ? COMBO_SRC : MISS_SRC" alt="" />
    </div>

    <!-- Collision Effect -->
    <!-- <Transition name="fade" appear>
      <div v-show="collisionEffect" class="collision-effect"></div>
    </Transition> -->
    <!-- Render multiple TargetBell components -->
    <div v-for="bell in bells" :key="bell.id" :style="bell.style" :class="bell.class"
      :ref="(el) => addTargetBellRef(el, bell.id)">
      <TargetBell class="bold-28px" :text="bell.text" />
    </div>

    <!-- MainBell with dynamic movement based on device orientation -->
    <div class="bell" :style="bellStyle" ref="mainBellContainer">
      <MainBell />
    </div>


    <Button v-if="showStartButton" @click="gameStart" label="게임 시작" label-size="text-semi-bold"
      class="start-button md main" />

    <div v-if="needPermission" class="message-container"
      :class="isMessage ? 'message-container-active' : 'message-container-prev'">
      <p class="message text-xs text-semi-bold">
        {{
          isKorean
            ? '게임을 시작하기 위해 권한을 허용해 주세요!'
            : 'Ding-dong! Peace wise saying has been delivered 💌'
        }}
      </p>
      <Button @click="requestPermission" label="확인" label-size="text-xs text-semi-bold"
        class="permission-button main" />
    </div>

    <audio ref="audio" src="https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/schoolbell_BGM.wav" preload="auto"></audio>
    <img v-for="bellEffect in bellEffectList" :key="bellEffect.id" :style="bellEffect?.style" :src="BELL_EFFECT"
      alt="bell-effect" />
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: calc(var(--vh) * 100);
  background-color: transparent;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  color: black;
  z-index: 100;
  padding-bottom: 16px;
  box-sizing: border-box;
  border-radius: 24px 24px 0 0;
  overflow: hidden;
}

.bell {
  position: relative;
}

.permission-button {
  padding: 5px 15px;
  border-radius: 24px;
  z-index: 1000;
}

.start-button {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.start-button {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.combo-status {
  position: fixed;
  top: 80px;
  left: 50%;
  width: 180px;
  height: 80px;
  transform: translateX(-50%);
}

.score {
  position: fixed;
  top: 85px;
  left: 90%;
  width: max-content;
  transform: translateX(-50%);
}

.collision-effect {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 215, 0, 0.5);
  animation: flash 0.3s ease-out;
  z-index: 102;
}

.falling-bell {
  animation: fall 2s linear forwards;
}

.score-text {
  color: var(--color-dark-40);
  font-weight: 900;
  -webkit-text-stroke: 5px var(--color-light-20);
  font-size: 40px;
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
  background-color: var(--color-white);
  border-radius: 32px;
  transition: all 1s;
  z-index: 999;
}
</style>
