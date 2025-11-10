<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  guideList: Array,
  keyword: String,
});
</script>
<template>
  <section class="guide-container">
    <div class="bar">
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M0 0H12V5.25H5.625V12H0V0Z" fill="#10181F" />
      </svg>
    </div>
    <p class="emphasis-text title-16px" v-show="props.keyword">{{ props.keyword }}</p>
    <div class="text-container">
      <p v-for="(p, i) in props.guideList" :key="i" class="guide-text body-14px">
        {{ p }}
      </p>
    </div>
  </section>
</template>
<style scoped>
.guide-container {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  padding: 12px 16px 0 16px;
}
.emphasis-text {
  width: 69%;
}

.text-container {
  line-height: 24px;
  letter-spacing: -0.5px;
  color: var(--color-black);
}
</style>
