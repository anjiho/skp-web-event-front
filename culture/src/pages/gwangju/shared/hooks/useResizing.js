import { ref } from 'vue';
import { getVh } from '../lib/getViewPort';

const useResizing = () => {
  const RESIZING_OPTION = {
    max: 83,
    min: 30,
    range: 50,
  };
  const isTouchRef = ref(false);
  const startYRef = ref(null);
  const newHeightRef = ref(null);
  const rangeOperation = ref(null);
  const isOpen = ref(false);
  const vh = getVh();
  const handleTouchStart = (event) => {
    event.preventDefault();
    const totalHeiht = window.innerHeight;
    startYRef.value = totalHeiht - event.touches[0].clientY - vh * 7.5;

    isTouchRef.value = true;
  };

  const handleTouchMove = (event) => {
    event.preventDefault();

    if (isTouchRef.value) {
      rangeOperation.value = newHeightRef.value - startYRef.value;
      const totalHeiht = window.innerHeight;
      const newTopHeiht = totalHeiht - event.touches[0].clientY - vh * 7.5;

      if (newTopHeiht > vh * RESIZING_OPTION.min && newTopHeiht < vh * RESIZING_OPTION.max)
        newHeightRef.value = newTopHeiht;
    }
  };

  const handleTouchEnd = (event) => {
    event.preventDefault();
    if (Math.abs(rangeOperation.value) < RESIZING_OPTION.range) {
      if (startYRef.value < newHeightRef.value) {
        newHeightRef.value = vh * RESIZING_OPTION.min;
        isOpen.value = false;
      }
      if (startYRef.value > newHeightRef.value) {
        newHeightRef.value = vh * RESIZING_OPTION.max;
        isOpen.value = true;
      }
      isTouchRef.value = false;
      return;
    }
    if (startYRef.value < newHeightRef.value) {
      newHeightRef.value = vh * RESIZING_OPTION.max;
      isOpen.value = true;
    }
    if (startYRef.value > newHeightRef.value) {
      newHeightRef.value = vh * RESIZING_OPTION.min;
      isOpen.value = false;
    }
    isTouchRef.value = false;
  };

  return {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    isTouchRef,
    newHeightRef,
    isOpen
  };
};
export default useResizing;
