<script setup>
import { defineModel, defineProps } from 'vue';
const props = defineProps({ label: String, placeholder: String, isCenter: Boolean });
const model = defineModel();
</script>
<template>
  <div>
    <label v-if="props.label" :for="props.label">{{ props.label }}</label>
    <input type="text" :placeholder="props.placeholder" :class="isCenter && 'center'" v-model="model" />
  </div>
</template>
<style scoped>
.center {
  text-align: center;
}
</style>
