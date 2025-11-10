<script setup>
import { nextTick, onMounted, watch, defineEmits, ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useGameStore } from '../../../app/store/useGameStore';
import ColorSelector from '../../../shared/components/ColorSelector.vue';
import PinWheel from '../../../entities/game/pinwheel/PinWheel.vue';
import Button from '../../../shared/components/Button.vue';

const emit = defineEmits(['setSticker', 'disposeSticker']);

const router = useRouter();
const { currentPinWheelRef } = storeToRefs(useGameStore());

const pinwheelRef = ref(null);

const rotatePinWheel = async () => {
  await nextTick();
  const el = document.querySelector('.pin-wheel-svg');
  if (el) {
    el.classList.remove('rotate-right');
    setTimeout(() => {
      el.classList.add('rotate-right');
    }, 100);
  } else {
    console.warn('Element with class .pin-wheel not found');
  }
};

const navigateToMain = () => {
  localStorage.setItem('pinwheel', '');
  const svg = document.querySelector('.pin-wheel-svg');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const img = new Image();
  img.src = 'data:image/svg+xml;base64,' + btoa(svg.outerHTML);
  img.onload = () => {
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
    const png = canvas.toDataURL('image/png');
    localStorage.setItem('pinwheel', png);
    emit('setSticker');

    router.push({
      name: 'PinWheel',
      params: { id: 3 },
    });
  };
};

watch(currentPinWheelRef, (newValue, prevValue) => {
  if (newValue?.type !== prevValue?.type) {
    rotatePinWheel();
  }
});

onMounted(() => {
  pinwheelRef.value = document.querySelector('.pin-wheel');
  currentPinWheelRef.value = null;
});
</script>

<template>
  <div class="pin-wheel-select">
    <PinWheel class="pin-wheel" />
    <ColorSelector class="color-selector" />
    <Button @click="navigateToMain" class="submit-button" type="main md" label="선택 완료" />
  </div>
</template>

<style scoped>
.pin-wheel-select {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
}

.pin-wheel {
  margin-bottom: 50%;
}

.color-selector {
  position: fixed;
  top: 50%;
  left: 90%;
  transform: translate(-50%, -50%);
}

.rotate-right {
  animation: rotate 1s cubic-bezier(0.25, 1, 0.5, 1) forwards;
}

.rotate-left {
  animation: rotate 1.5s linear reverse;
}

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  25% {
    transform: rotate(-50deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.submit-button {
  position: fixed;
  top: 90%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 999;
}
</style>
