<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '../../app/store/useGameStore';

const { currentPinWheelRef } = storeToRefs(useGameStore());

const indicatorPosition = ref(0);
const targetPosition = ref(100);

const gradientColors = [
  { type: 'red', code: '#f4354b', opacity: false },

  { type: 'yellow', code: '#ffe018', opacity: false },

  { type: 'green', code: '#7ae853', opacity: false },

  { type: 'blue', code: '#3eb8ef', opacity: false },

  { type: 'purple', code: '#6a4ddd', opacity: false },
];

const gradientBar = ref(null);
const isDragging = ref(false);

const updateColor = (position) => {
  const colorIndex = Math.floor((position / 90) * (gradientColors.length - 1));

  currentPinWheelRef.value = gradientColors[colorIndex];
};

const animateIndicator = () => {
  if (Math.abs(indicatorPosition.value - targetPosition.value) > 0.1) {
    indicatorPosition.value += (targetPosition.value - indicatorPosition.value) * 0.1;
    requestAnimationFrame(animateIndicator);
  } else {
    indicatorPosition.value = Math.min(targetPosition.value, 94);
  }
};

const handleTouchStart = (event) => {
  isDragging.value = true;
  handleTouchMove(event);
};

const handleTouchEnd = () => {
  isDragging.value = false;
};

const handleTouchMove = (event) => {
  if (!isDragging.value) return;

  const bar = gradientBar.value;
  const rect = bar.getBoundingClientRect();
  const touch = event.touches[0];
  const offsetY = touch.clientY - rect.top;
  const positionPercent = Math.min(Math.max((offsetY / rect.height) * 100, 0), 94);

  targetPosition.value = positionPercent;
  updateColor(targetPosition.value);
  requestAnimationFrame(animateIndicator);
};

onMounted(() => {
  window.addEventListener('touchmove', handleTouchMove);
  window.addEventListener('touchend', handleTouchEnd);
});

onBeforeUnmount(() => {
  window.removeEventListener('touchmove', handleTouchMove);
  window.removeEventListener('touchend', handleTouchEnd);
});
</script>

<template>
  <div class="color-picker">
    <div class="gradient-bar" @touchstart="handleTouchStart" ref="gradientBar">
      <div
        class="color-indicator"
        :style="{ top: `${indicatorPosition}%`, backgroundColor: currentPinWheelRef?.code }"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.color-picker {
  height: 320px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
  padding: 10px;
}

.gradient-bar {
  position: relative;
  height: 100%;
  width: 38px;
  background: linear-gradient(to bottom, #f4354b, #ffe018, #7ae853, #3eb8ef, #6a4ddd);
  padding: 10px;
  border-radius: 15px;
  border: 2px solid var(--color-white);
}

.color-indicator {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  border: 2px solid var(--color-white);
  transition: background-color 0.5s ease;
}
</style>
