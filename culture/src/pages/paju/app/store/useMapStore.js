import { ref } from 'vue';
import { defineStore } from 'pinia';
export const useMapStore = defineStore('map', () => {
  const isPositionLoadingRef = ref(true);
  const isWatchPositionRef = ref(false);
  const userPositionRef = ref(null);

  return {
    isPositionLoadingRef,
    isWatchPositionRef,
    userPositionRef,
  };
});
