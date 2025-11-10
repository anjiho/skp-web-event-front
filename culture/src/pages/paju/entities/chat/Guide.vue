<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  guide: String,
  keyword: String,
});
</script>
<template>
  <div class="guide-container">
    <p class="emphasis-text bold-14px" v-show="props.keyword">{{ props.keyword }}</p>
    <div class="text-container">
      <p class="guide-text light-14px">
        {{ props.guide }}
      </p>
    </div>
  </div>
</template>
<style scoped>
.guide-container {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  padding: 20px 16px 0 16px;
}
.emphasis-text {
  color: var(--color-blue-main);
}
.guide-text {
  white-space: pre-line;
}
.text-container {
  line-height: 24px;
  letter-spacing: -0.5px;
  color: var(--color-black);
  background-color: var(--color-white);
  border: 1px solid #dbebfb;
  border-radius: 0 16px 16px 16px;
  padding: 10px;
}
</style>
