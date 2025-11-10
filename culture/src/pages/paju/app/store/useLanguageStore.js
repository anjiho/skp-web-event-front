import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

export const useLanguageStore = defineStore('language', () => {
  const storedLanguage = localStorage.getItem('language');
  let initialLanguage;

  if (storedLanguage) {
    initialLanguage = storedLanguage;
  } else {
    const userLanguage = navigator.language || navigator.userLanguage;
    initialLanguage = userLanguage.includes('ko') ? 'ko' : 'en';
  }

  const languageRef = ref(initialLanguage);
  const isKorean = computed(() => languageRef.value === 'ko');

  const setLanguage = () => {
    languageRef.value = languageRef.value === 'ko' ? 'en' : 'ko';
    localStorage.setItem('language', languageRef.value);
  };

  return {
    languageRef,
    setLanguage,
    isKorean,
  };
});
