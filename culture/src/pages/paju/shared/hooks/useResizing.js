import { ref } from 'vue';
import { getVh } from '../lib/getViewPort';

const useResizing = () => {
  const RESIZING_OPTION = {
    max: 83,
    min: 30,
    hide: 0,
    range: 50,
  };

  const isTouchRef = ref(false);
  const startYRef = ref(null);
  const newHeightRef = ref(null);
  const rangeOperation = ref(null);
  const isOpen = ref(false);
  const vh = getVh();
  let animationFrameId = null;

  const handleTouchStart = (event) => {
    event.preventDefault();
    const totalHeight = window.innerHeight;
    startYRef.value = totalHeight - event.touches[0].clientY - vh * 7.5;

    isTouchRef.value = true;
  };

  const handleTouchMove = (event) => {
    event.preventDefault();

    if (isTouchRef.value) {
      rangeOperation.value = newHeightRef.value - startYRef.value;
      const totalHeight = window.innerHeight;
      const newTopHeight = totalHeight - event.touches[0].clientY - vh * 7.5;

      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(() => {
          if (newTopHeight > vh * RESIZING_OPTION.min && newTopHeight < vh * RESIZING_OPTION.max) {
            newHeightRef.value = newTopHeight;
          }
          animationFrameId = null;
        });
      }
    }
  };

  const handleTouchEnd = (event) => {
    event.preventDefault();

    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;

    if (Math.abs(rangeOperation.value) < RESIZING_OPTION.range) {
      if (startYRef.value < newHeightRef.value) {
        newHeightRef.value = vh * RESIZING_OPTION.min;
        isOpen.value = false;
      } else {
        newHeightRef.value = vh * RESIZING_OPTION.max;
        isOpen.value = true;
      }
    } else {
      if (startYRef.value < newHeightRef.value) {
        newHeightRef.value = vh * RESIZING_OPTION.max;
        isOpen.value = true;
      } else {
        newHeightRef.value = vh * RESIZING_OPTION.min;
        isOpen.value = false;
      }
    }
    isTouchRef.value = false;
  };

  const hideBottomSheet = () => {
    newHeightRef.value = vh * RESIZING_OPTION.hide;
  };

  const openBottomSheet = () => {
    newHeightRef.value = vh * RESIZING_OPTION.min;
  };

  return {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    isTouchRef,
    newHeightRef,
    hideBottomSheet,
    openBottomSheet,
    isOpen,
  };
};

export default useResizing;
