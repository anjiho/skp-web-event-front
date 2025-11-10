<script setup>
import { computed } from 'vue';

const GEOLOCATION_ERROR = [
  {
    errorCode: 1,
    errorMessage: ['길찾기 서비스 이용을 위해', '브라우저 위치 권한을 허용해주세요.'],
  },
];

const errorMessage = computed(() => {
  return GEOLOCATION_ERROR.find((error) => error.errorCode === 1).errorMessage;
});
</script>
<template>
  <article class="warning-message-container">
    <p v-for="(message, index) of errorMessage" :key="index" class="warning-message">{{ message }}</p>
  </article>
</template>
<style scoped>
.warning-message-container {
  position: fixed;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  /* gap: 10px; */
  padding: 16px;
  border-radius: 32px;
  border: 1px solid var(--color-gray-10);
  background: rgba(254, 254, 254, 0.85);
  border-radius: 32px;
  flex-direction: column;
}
.warning-message {
  text-align: center;
}
</style>
