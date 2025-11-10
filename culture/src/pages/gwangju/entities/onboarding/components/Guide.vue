<script setup>
import RectangleIcon from '@/pages/gwangju/shared/icons/biennalle/RectangleIcon.vue';

const props = defineProps({ guide: Array });
</script>
<template>
  <div class="guide-container">
    <div class="guide-text-container">
      <p class="title-16px guide-text" v-for="(p, index) in props.guide" :key="index">{{ p }}</p>
    </div>
    <RectangleIcon class="left-top" />
    <RectangleIcon class="right-bottom" />
  </div>
</template>
<style scoped>
.guide-container {
  position: relative;
  width: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.guide-text-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background-color: var(--color-white);
  z-index: 1;
}
.guide-text {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-white);
  z-index: 1;
}
.left-top {
  position: absolute;
  left: -7px;
  top: -7px;
}
.right-bottom {
  position: absolute;
  right: -6px;
  bottom: -6px;
}
</style>
