import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

export const useLanguageStore = defineStore('language', () => {
  const languageRef = ref(localStorage.getItem('language') || 'ko');
  const isKorean = computed(() => languageRef.value === 'ko');

  const setInitLanguange = ({ language }) => {
    const prevChatList = JSON.parse(localStorage.getItem('chatList')) || [];
    if (prevChatList.length > 0) {
      localStorage.setItem('chatList', JSON.stringify([]));
    }
    languageRef.value = language;
    localStorage.setItem('language', language);
  };

  return {
    languageRef,
    setInitLanguange,
    isKorean,
  };
});
