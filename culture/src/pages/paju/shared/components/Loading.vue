<script setup></script>
<template>
  <main class="loading-page">
    <video
      autoplay
      muted
      playsinline
      src="https://paju.s3.ap-northeast-2.amazonaws.com/main_loading.MP4"
      class="video"
    />
  </main>
</template>
<style scoped>
.loading-page {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: calc(100 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  background-color: var(--color-white);
}
.video {
  width: 200px;
  height: 200px;
}
</style>
