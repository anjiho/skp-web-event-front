<script setup>
import { defineProps } from 'vue';
import { storeToRefs } from 'pinia';
import { useChatStore } from '../../app/store/useChatStore';
const props = defineProps({
  message: String,
});

const { sendMessageElementRef } = storeToRefs(useChatStore());
</script>
<template>
  <div ref="sendMessageElementRef" class="send-message-container">
    <div class="send-message">
      <p class="send-message-text">{{ props.message }}</p>
    </div>
  </div>
</template>
<style scoped>
.send-message-container {
  color: white;
  display: flex;
  flex-direction: row-reverse;
  width: 100%;
  padding: 12px 16px 0 16px;
}
.send-message {
  line-height: 24px;
  letter-spacing: -0.5px;
  color: var(--color-white);
  background-color: var(--color-dark-40);
  border-radius: 16px 0 16px 16px;
  padding: 10px;
  z-index: 1;
}
</style>
