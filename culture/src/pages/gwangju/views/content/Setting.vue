<script setup>
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';

import { useExhibitionStore } from '../../app/store/useExhibitionStore';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useContentStore } from '../../app/store/useContentStore';

import BottomNavigation from '../../entities/content/components/BottomNavigation.vue';
import Button from '../../shared/components/Button.vue';

const { isKorean, languageRef } = storeToRefs(useLanguageStore());
const { exhibitionRef } = storeToRefs(useExhibitionStore());
const { detailedLocationRef } = storeToRefs(useContentStore());
const { setInitLanguange } = useLanguageStore();
const { setExhibition } = useExhibitionStore();

const currentLanguageRef = ref(languageRef.value);
const currentExhibitionRef = ref(exhibitionRef.value);

const prevLanguageRef = ref(currentLanguageRef.value);
const prevExhibitionRef = ref(currentExhibitionRef.value);

const isButtonActive = computed(() => {
  return prevExhibitionRef.value !== currentExhibitionRef.value || prevLanguageRef.value !== currentLanguageRef.value;
});

const handleLanguageClick = ({ language }) => {
  currentLanguageRef.value = language;
};
const handleExhibitionClick = ({ exhibition }) => {
  currentExhibitionRef.value = exhibition;
};

const handleSubmitClick = () => {
  setInitLanguange({ language: currentLanguageRef.value });
  setExhibition({ exhibition: currentExhibitionRef.value });
  prevLanguageRef.value = currentLanguageRef.value;
  prevExhibitionRef.value = currentExhibitionRef.value;
  detailedLocationRef.value = '전체';
};
</script>
<template>
  <main class="setting-page">
    <section class="language-button-container">
      <Button
        @click="handleLanguageClick({ language: 'ko' })"
        class="language-button md button"
        :class="currentLanguageRef === 'ko' ? 'black' : 'gray-20'"
        :label="'한글'"
      />
      <Button
        @click="handleLanguageClick({ language: 'en' })"
        class="language-button md button"
        :class="currentLanguageRef === 'en' ? 'black' : 'gray-20'"
        :label="'English'"
      />
    </section>

    <section class="exhibition-button-container">
      <Button
        @click="handleExhibitionClick({ exhibition: 'main' })"
        class="exhibition-button md button"
        :class="currentExhibitionRef === 'main' ? 'black' : 'gray-20'"
        :label="isKorean ? '본전시' : 'Main'"
      />
      <Button
        @click="handleExhibitionClick({ exhibition: 'pavilion' })"
        class="exhibition-button md black button"
        :class="currentExhibitionRef === 'pavilion' ? 'black' : 'gray-20'"
        :label="isKorean ? '파빌리온' : 'Pavilion'"
      />
    </section>
    <Button
      @click="handleSubmitClick"
      class="submit-button lg button"
      :class="isButtonActive ? 'black' : 'disable'"
      :label="isKorean ? '적용하기' : 'Complate'"
      :disable="!isButtonActive"
    />

    <BottomNavigation />
  </main>
</template>
<style scoped>
.setting-page {
  width: 100%;
  height: calc(100 * var(--vh));
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.language-button-container {
  width: 100%;
  display: flex;
  gap: 10px;
}
.exhibition-button-container {
  width: 100%;
  display: flex;
  gap: 10px;
}
</style>
