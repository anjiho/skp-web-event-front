<script setup>
import src from '../../app/constants/getImage';
</script>

<template>
  <article class="title-image-container">
    <img class="title-image" :src="src.INTRO_MAIN_TITLE" alt="peace-text" />

    <p class="pre-font date-text">이벤트 기간 : 24.11.00 ~ 24.11.00</p>
  </article>
</template>
<style scoped>
.title-image-container {
  position: relative;
  width: 100%;
}
.title-image {
  width: 100%;
  height: 130px;
}
.sub-text {
  position: absolute;
  top: 10px;
  left: 45px;
  width: 90px;
}
.title-content {
  min-width: fit-content;
  color: var(--color-blue);
  font-size: 24px;
  white-space: nowrap;
  padding: 10px 0 0 0;
}
.date-text {
  position: absolute;
  bottom: 10px;
  width: 100%;
  font-size: 12px;
  color: #666666;
}
</style>
