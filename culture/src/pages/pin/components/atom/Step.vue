<script setup>
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
});
</script>
<template>
  <article class="step">
    <svg
      class="chip x-center"
      width="100"
      height="30"
      viewBox="0 0 100 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="100" height="30" rx="15" fill="#006241" />
    </svg>
    <p class="label pre-font">{{ props.label }}</p>
    <svg class="bar" width="345" height="1" viewBox="0 0 345 1" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line y1="0.5" x2="345" y2="0.5" stroke="#006241" />
    </svg>
  </article>
</template>

<style scoped>
.step {
  position: relative;
}
.label {
  color: white;
  font-weight: 600;
  position: absolute;
  top: 80%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>
