<script setup>
import { defineProps } from 'vue';

const props = defineProps({ src: [String, Array], placeholder: String, alt: String });
</script>
<template>
  <img :src="props.src" :src-placeholder="props.placeholder" :alt="props.alt" />
</template>
