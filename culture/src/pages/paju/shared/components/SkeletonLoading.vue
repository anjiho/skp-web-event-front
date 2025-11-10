<script setup>
import { defineProps } from 'vue';
const props = defineProps({
  length: {
    type: Number,
    require: false,
  },
});
</script>
<template>
  <div class="skeleton-loader">
    <div class="skeleton-item" v-for="i in props.length ? props.length : 5" :key="i"></div>
  </div>
</template>
<style scoped>
.skeleton-loader {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
}
.skeleton-item {
  height: 60px;
  background: #e0e0e0;
  border-radius: 5px;
  animation: pulse 1.5s infinite ease-in-out;
}
</style>
