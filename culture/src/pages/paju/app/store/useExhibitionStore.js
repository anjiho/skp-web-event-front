import { defineStore, storeToRefs } from 'pinia';
import { computed, ref } from 'vue';
import { useLanguageStore } from './useLanguageStore';

export const useExhibitionStore = defineStore('exhibition', () => {
  const { isKorean } = storeToRefs(useLanguageStore());
  const exhibitionRef = ref(localStorage.getItem('exhibition') || null);
  const exhibitionLabelRef = computed(() => {
    if (exhibitionRef.value === 'main') {
      return isKorean.value ? '본전시' : 'Main';
    } else {
      return isKorean.value ? '파빌리온' : 'Pavilion';
    }
  });

  const setExhibition = ({ exhibition }) => {
    exhibitionRef.value = exhibition;
    localStorage.setItem('exhibition', exhibition);
  };

  const getCurrentExhibitionLebel = ({ exhibition }) => {
    if (exhibition === 'main') {
      return isKorean.value ? '본전시' : 'Main';
    } else {
      return isKorean.value ? '파빌리온' : 'Pavilion';
    }
  };

  return {
    exhibitionRef,
    exhibitionLabelRef,
    setExhibition,
    getCurrentExhibitionLebel,
  };
});
