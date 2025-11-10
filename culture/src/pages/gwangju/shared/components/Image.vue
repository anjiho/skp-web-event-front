<script setup>
import vLazyImage from 'v-lazy-image';
import { defineProps } from 'vue';
/**
 * src: 이미지 주소
 * placeholder: 이미지 로딩 중에 보여줄 이미지
 *  - 저 품질로 이미지를 미리 불러와줌
 */
const props = defineProps({ src: String, placeholder: String, alt: String });
</script>
<template>
  <v-lazy-image :src="props.src" :src-placeholder="props.placeholder" :alt="props.alt" />
</template>
<style scoped>
.v-lazy-image {
  filter: blur(10px);
  transition: filter 0.7s;
}

.v-lazy-image-loaded {
  filter: blur(0);
}
</style>
