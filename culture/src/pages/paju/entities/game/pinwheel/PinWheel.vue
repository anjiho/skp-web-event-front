<script setup>
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '../../../app/store/useGameStore';
import Red from '../../../shared/icons/game/pinwheel/Red.vue';
import Blue from '../../../shared/icons/game/pinwheel/Blue.vue';
import Green from '../../../shared/icons/game/pinwheel/Green.vue';
import Purple from '../../../shared/icons/game/pinwheel/Purple.vue';
import Yellow from '../../../shared/icons/game/pinwheel/Yellow.vue';
import LongStick from '../../../shared/icons/game/pinwheel/LongStick.vue';
import { delay } from '../../../shared/lib/delay';

const { currentPinWheelRef } = storeToRefs(useGameStore());
const isRotating = ref(false);

const getCurrentPinWheel = computed(() => {
  switch (currentPinWheelRef.value?.type) {
    case 'red':
      return Red;

    case 'blue':
      return Blue;

    case 'green':
      return Green;

    case 'purple':
      return Purple;

    case 'yellow':
      return Yellow;

    default:
      return Red;
  }
});

watch(currentPinWheelRef, async () => {
  isRotating.value = true;
  await delay(1000);
  isRotating.value = false;
});
</script>

<template>
  <div>
    <component :is="getCurrentPinWheel" :class="['pin-wheel-svg', { rotate: isRotating }]" />
    <LongStick class="stick" />
  </div>
</template>

<style scoped>
.pin-wheel-svg {
  position: fixed;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 999;
  transition: transform 0.3s ease;
}

.rotate {
  animation: rotate 1s cubic-bezier(0.25, 1, 0.5, 1) forwards;
}

.stick {
  position: fixed;
  z-index: 998;
  top: 70%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@keyframes rotate {
  0% {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  25% {
    transform: translate(-50%, -50%) rotate(-50deg);
  }
  100% {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}
</style>
