import { ref, onBeforeUnmount } from 'vue';

const useLoading = ({ delay }) => {
  let loadingTimer = null;
  const isLoading = ref(true);

  loadingTimer = setTimeout(() => {
    isLoading.value = false;
  }, delay);

  onBeforeUnmount(() => {
    if (loadingTimer) {
      clearTimeout(loadingTimer);
      loadingTimer = null;
    }
  });

  return {
    isLoading,
  };
};
export default useLoading;
