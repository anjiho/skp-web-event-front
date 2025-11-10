<script setup>
import { defineProps } from 'vue';
const props = defineProps({
  newHeightRef: { type: Number, required: false },
  isTouchRef: { type: Boolean, required: true },
  handleTouchStart: { type: Function, required: true },
  handleTouchMove: { type: Function, required: true },
  handleTouchEnd: { type: Function, required: true },
});
</script>

<template>
  <section
    class="bottom-sheet-wrapper"
    :style="{ height: `${props.newHeightRef}px` }"
    :class="!props.isTouchRef && 'content-container-transition'"
  >
    <div
      class="bottom-sheet-header"
      :class="props.isTouchRef && 'bottom-sheet-header-active'"
      @touchstart="props.handleTouchStart"
      @touchmove="props.handleTouchMove"
      @touchend="props.handleTouchEnd"
    >
      <div class="bar" />
    </div>
    <slot />
  </section>
</template>

<style scoped>
.bottom-sheet-header {
  position: sticky;
  top: 0;
  left: 0;
  min-height: 40px;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-white);
  transition: 0.3s background-color;
  z-index: 2;
  touch-action: none;
  box-shadow: 0 -10px 10px -10px rgba(0, 0, 0, 0.2);
  border-radius: 4px 4px 0 0;
}

.bottom-sheet-header-active {
  background-color: var(--color-light-30);
}

.bar {
  border-radius: 8px;
  background: var(--color-light-30);
  width: 32px;
  height: 4px;
  flex-shrink: 0;
}

.bottom-sheet-wrapper {
  position: fixed;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: calc(30 * var(--vh));
  left: 0;
  bottom: calc(8 * var(--vh));
  background-color: var(--color-white);
  border-radius: 12px 12px 0 0;
  transition: none;
  z-index: 3;
}
</style>
