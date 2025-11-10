<script setup>
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import Button from './Button.vue';
import KoreanIcon from '../icons/biennalle/KoreanIcon.vue';
import EnglishIcon from '../icons/biennalle/EnglishIcon.vue';

const { setLanguage } = useLanguageStore();
const { isKorean } = storeToRefs(useLanguageStore());
</script>
<template>
  <Button class="language-button" @click="setLanguage" :icon="!isKorean ? KoreanIcon : EnglishIcon" />
</template>
<style scoped>
.language-button {
  width: 28px;
  height: 28px;
  color: var(--color-primary-300);
}
</style>
