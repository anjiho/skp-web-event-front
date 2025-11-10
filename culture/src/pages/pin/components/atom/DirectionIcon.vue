<script setup>
const props = defineProps({
  theta: { type: Number, required: false },
});
</script>
<template>
  <svg
    :style="{ transform: `rotate(${props.theta}deg)` }"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_32_2502)">
      <circle cx="24" cy="24" r="24" fill="" />
      <path
        d="M12.2199 34.0032L22.0366 11.9903C22.8237 10.2253 25.1763 10.2253 25.9634 11.9903L35.7801 34.0032C36.6695 35.9977 34.6945 38.0664 32.8441 37.0785L24.9725 32.8758C24.3603 32.5489 23.6397 32.5489 23.0275 32.8758L15.1559 37.0785C13.3055 38.0664 11.3305 35.9977 12.2199 34.0032Z"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip0_32_2502">
        <rect width="48" height="48" rx="5.76" fill="white" />
      </clipPath>
    </defs>
  </svg>
</template>
